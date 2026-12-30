package org.isharaar.focus

import android.app.Activity
import android.app.ActivityManager
import android.app.KeyguardManager
import android.content.Context
import android.content.Intent
import android.media.AudioManager
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import com.facebook.fbreact.specs.NativeIsharaFocusSpec
import com.facebook.react.bridge.ActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.UiThreadUtil
import java.util.concurrent.atomic.AtomicBoolean

/**
 * App-local TurboModule for study time: app pinning (`startLockTask`), screen and call state,
 * and the phone's own unlock screen as a grown-up check. Spec: src/native/NativeIsharaFocus.ts.
 *
 * Platform classes only: no extra permission and no extra dependency. Nothing here logs.
 * The grown-up check uses the keyguard confirm-credential screen at every API level, not
 * BiometricPrompt: BiometricPrompt needs USE_BIOMETRIC, and the confirm screen offers
 * biometrics itself on API 29+.
 */
class IsharaFocusModule(reactContext: ReactApplicationContext) : NativeIsharaFocusSpec(reactContext) {

  // The grown-up check in flight. Read and written on the UI thread only.
  private var pendingCheck: SettleOnce? = null

  private val activityListener = object : ActivityEventListener {
    override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
      if (requestCode != REQUEST_CONFIRM_CREDENTIAL) return
      val check = pendingCheck ?: return
      finishCheck(check, resultCode == Activity.RESULT_OK)
    }

    override fun onNewIntent(intent: Intent) = Unit
  }

  init {
    reactContext.addActivityEventListener(activityListener)
  }

  override fun startPinning() {
    UiThreadUtil.runOnUiThread {
      val activity = reactApplicationContext.currentActivity ?: return@runOnUiThread
      try {
        activity.startLockTask()
      } catch (ignored: RuntimeException) {
        // Pinning is not allowed on this phone, or the activity cannot be pinned right now (for
        // example it is finishing or not in the foreground).
      }
    }
  }

  override fun stopPinning() {
    UiThreadUtil.runOnUiThread {
      val activity = reactApplicationContext.currentActivity ?: return@runOnUiThread
      try {
        activity.stopLockTask()
      } catch (ignored: RuntimeException) {
        // Not pinned, the activity is going away, or a device policy the app cannot lift pinned it.
      }
    }
  }

  override fun getPinState(): String {
    val activityManager = systemService<ActivityManager>(Context.ACTIVITY_SERVICE) ?: return PIN_NONE
    return when (activityManager.lockTaskModeState) {
      ActivityManager.LOCK_TASK_MODE_PINNED -> PIN_PINNED
      ActivityManager.LOCK_TASK_MODE_LOCKED -> PIN_LOCKED
      else -> PIN_NONE
    }
  }

  override fun isDeviceSecure(): Boolean =
    systemService<KeyguardManager>(Context.KEYGUARD_SERVICE)?.isDeviceSecure ?: false

  override fun isScreenOn(): Boolean =
    systemService<PowerManager>(Context.POWER_SERVICE)?.isInteractive ?: true

  override fun isInCall(): Boolean =
    when (systemService<AudioManager>(Context.AUDIO_SERVICE)?.mode) {
      AudioManager.MODE_RINGTONE, AudioManager.MODE_IN_CALL, AudioManager.MODE_IN_COMMUNICATION -> true
      else -> false
    }

  override fun confirmDeviceCredential(title: String, description: String, promise: Promise) {
    val check = SettleOnce(promise)
    UiThreadUtil.runOnUiThread {
      try {
        startCheck(check, title, description)
      } catch (ignored: Exception) {
        // The confirm screen could not be started: the check is not passed.
        finishCheck(check, false)
      }
    }
  }

  // JS timers pause while the app is in the background; this one does not.
  override fun delay(ms: Double, promise: Promise) {
    Handler(Looper.getMainLooper()).postDelayed({ promise.resolve(null) }, ms.toLong().coerceAtLeast(0L))
  }

  /** Runs on the UI thread. Settles [check] itself when the check cannot be shown. */
  private fun startCheck(check: SettleOnce, title: String, description: String) {
    // A check that never got its answer must not block every later one: it did not pass.
    pendingCheck?.let { finishCheck(it, false) }
    val activity = reactApplicationContext.currentActivity
    val keyguard = systemService<KeyguardManager>(Context.KEYGUARD_SERVICE)
    if (activity == null || keyguard == null || !keyguard.isDeviceSecure) {
      check.resolve(false)
      return
    }
    pendingCheck = check
    showKeyguardConfirm(activity, keyguard, check, title, description)
  }

  /** The phone's own confirm-credential screen (every API level), answered in onActivityResult. */
  @Suppress("DEPRECATION") // Deprecated from API 29 but still present at API 36; needs no permission.
  private fun showKeyguardConfirm(
    activity: Activity,
    keyguard: KeyguardManager,
    check: SettleOnce,
    title: String,
    description: String,
  ) {
    val intent = keyguard.createConfirmDeviceCredentialIntent(title, description)
    if (intent == null) {
      finishCheck(check, false)
      return
    }
    activity.startActivityForResult(intent, REQUEST_CONFIRM_CREDENTIAL)
  }

  /** UI thread only. Clears the pending check if it is [check], then settles it. */
  private fun finishCheck(check: SettleOnce, passed: Boolean) {
    if (pendingCheck === check) pendingCheck = null
    check.resolve(passed)
  }

  override fun invalidate() {
    reactApplicationContext.removeActivityEventListener(activityListener)
    UiThreadUtil.runOnUiThread { pendingCheck?.let { finishCheck(it, false) } }
    super.invalidate()
  }

  private inline fun <reified T> systemService(name: String): T? =
    reactApplicationContext.getSystemService(name) as? T

  /** Resolves the promise at most once, whichever callback gets there first. */
  private class SettleOnce(private val promise: Promise) {
    private val settled = AtomicBoolean(false)

    fun resolve(value: Boolean) {
      if (settled.compareAndSet(false, true)) promise.resolve(value)
    }
  }

  companion object {
    const val NAME = NativeIsharaFocusSpec.NAME
    private const val REQUEST_CONFIRM_CREDENTIAL = 7421
    private const val PIN_NONE = "none"
    private const val PIN_PINNED = "pinned"
    private const val PIN_LOCKED = "locked"
  }
}

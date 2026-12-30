package org.isharaar.focus

import android.annotation.TargetApi
import android.app.Activity
import android.app.ActivityManager
import android.app.KeyguardManager
import android.content.Context
import android.content.Intent
import android.hardware.biometrics.BiometricManager
import android.hardware.biometrics.BiometricPrompt
import android.media.AudioManager
import android.os.Build
import android.os.CancellationSignal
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
 */
class IsharaFocusModule(reactContext: ReactApplicationContext) : NativeIsharaFocusSpec(reactContext) {

  // The grown-up check in flight. Read and written on the UI thread only.
  private var pendingCheck: SettleOnce? = null
  private var pendingCancel: CancellationSignal? = null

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
      } catch (ignored: IllegalStateException) {
        // The activity is not in a state that can be pinned (for example it is finishing).
      } catch (ignored: SecurityException) {
        // Pinning is not allowed on this phone.
      }
    }
  }

  override fun stopPinning() {
    UiThreadUtil.runOnUiThread {
      val activity = reactApplicationContext.currentActivity ?: return@runOnUiThread
      try {
        activity.stopLockTask()
      } catch (ignored: IllegalStateException) {
        // Not pinned, or the activity is going away.
      } catch (ignored: SecurityException) {
        // Pinned by a device policy the app cannot lift.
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
        // No title, no activity window, or the platform refused the prompt: the check is not passed.
        finishCheck(check, false)
      }
    }
  }

  /** Runs on the UI thread. Settles [check] itself when the check cannot be shown. */
  private fun startCheck(check: SettleOnce, title: String, description: String) {
    val activity = reactApplicationContext.currentActivity
    val keyguard = systemService<KeyguardManager>(Context.KEYGUARD_SERVICE)
    if (activity == null || keyguard == null || !keyguard.isDeviceSecure || pendingCheck != null) {
      check.resolve(false)
      return
    }
    pendingCheck = check
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      showBiometricPrompt(activity, check, title, description)
    } else {
      showKeyguardConfirm(activity, keyguard, check, title, description)
    }
  }

  /** API 29+: the platform prompt, which accepts a fingerprint or face, or the screen lock. */
  @TargetApi(Build.VERSION_CODES.Q)
  @Suppress("DEPRECATION") // setDeviceCredentialAllowed is the only way on API 29.
  private fun showBiometricPrompt(activity: Activity, check: SettleOnce, title: String, description: String) {
    val builder = BiometricPrompt.Builder(activity).setTitle(title).setDescription(description)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      builder.setAllowedAuthenticators(
        BiometricManager.Authenticators.BIOMETRIC_WEAK or BiometricManager.Authenticators.DEVICE_CREDENTIAL,
      )
    } else {
      builder.setDeviceCredentialAllowed(true)
    }
    val prompt = builder.build()
    val cancel = CancellationSignal()
    pendingCancel = cancel
    prompt.authenticate(
      cancel,
      activity.mainExecutor,
      object : BiometricPrompt.AuthenticationCallback() {
        override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
          finishCheck(check, true)
        }

        // Cancel, lockout, no hardware and every other end of the prompt.
        override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
          finishCheck(check, false)
        }
        // onAuthenticationFailed (a finger or face not recognised) keeps the prompt open: not settled.
      },
    )
  }

  /** API 26-28: the phone's own confirm-credential screen, answered in onActivityResult. */
  @Suppress("DEPRECATION") // createConfirmDeviceCredentialIntent is deprecated from API 29 only.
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
    if (pendingCheck === check) {
      pendingCheck = null
      pendingCancel = null
    }
    check.resolve(passed)
  }

  override fun invalidate() {
    reactApplicationContext.removeActivityEventListener(activityListener)
    UiThreadUtil.runOnUiThread {
      pendingCancel?.cancel()
      pendingCheck?.let { finishCheck(it, false) }
    }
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

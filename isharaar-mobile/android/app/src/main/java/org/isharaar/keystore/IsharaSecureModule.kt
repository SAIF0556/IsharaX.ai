package org.isharaar.keystore

import android.app.ActivityManager
import android.content.Context
import android.content.pm.ActivityInfo
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.media.MediaCodecList
import android.os.Build
import android.os.PowerManager
import com.facebook.fbreact.specs.NativeIsharaSecureSpec
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableMap
import org.isharaar.app.BuildConfig
import java.security.SecureRandom
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.PBEKeySpec

/**
 * App-local TurboModule: learner.db key vault, PIN hashing, the device-tier probe, the
 * "is there internet" check and the landscape switch for full-screen signs.
 * Spec: src/native/NativeIsharaSecure.ts.
 *
 * Nothing here logs key material, PINs or hashes.
 */
class IsharaSecureModule(reactContext: ReactApplicationContext) :
  NativeIsharaSecureSpec(reactContext) {

  private val vault = KeyVault(reactContext.applicationContext)
  private val secureRandom = SecureRandom()

  // One background thread: key unwrap and PBKDF2 must never run on the JS thread.
  private val worker: ExecutorService = Executors.newSingleThreadExecutor { runnable ->
    Thread(runnable, "ishara-secure").apply { isDaemon = true }
  }

  override fun getDbKey(promise: Promise) {
    worker.execute {
      try {
        val raw = vault.getOrCreateDbKey()
        // SQLCipher raw-key syntax: skips SQLCipher's own KDF, which saves hundreds of
        // milliseconds of cold start on 2 GB phones. The key is already 256 random bits.
        val literal = "x'" + raw.toHex() + "'"
        raw.fill(0)
        promise.resolve(literal)
      } catch (e: KeyLostException) {
        promise.reject(E_KEY_LOST, e.message, e)
      } catch (e: Exception) {
        promise.reject(E_KEY_VAULT, e.message, e)
      }
    }
  }

  override fun resetDbKey(promise: Promise) {
    worker.execute {
      try {
        vault.reset()
        promise.resolve(null)
      } catch (e: Exception) {
        promise.reject(E_KEY_VAULT, e.message, e)
      }
    }
  }

  override fun hashPin(pin: String, saltHex: String, iterations: Double, promise: Promise) {
    worker.execute {
      val chars = pin.toCharArray()
      val spec = PBEKeySpec(chars, saltHex.hexToBytes(), iterations.toInt(), PIN_HASH_BITS)
      try {
        val factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
        promise.resolve(factory.generateSecret(spec).encoded.toHex())
      } catch (e: Exception) {
        promise.reject(E_PIN_HASH, e.message, e)
      } finally {
        spec.clearPassword()
        chars.fill('\u0000')
      }
    }
  }

  override fun randomHex(byteCount: Double): String {
    val bytes = ByteArray(byteCount.toInt().coerceIn(1, 1024))
    secureRandom.nextBytes(bytes)
    return bytes.toHex()
  }

  override fun getDeviceProfile(): WritableMap {
    val activityManager =
      reactApplicationContext.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
    val memory = ActivityManager.MemoryInfo().also { activityManager.getMemoryInfo(it) }
    return Arguments.createMap().apply {
      putDouble("totalRamBytes", memory.totalMem.toDouble())
      putBoolean("isLowRamDevice", activityManager.isLowRamDevice)
      putDouble("sdkInt", Build.VERSION.SDK_INT.toDouble())
      putDouble("maxHardwareDecoders", countHardwareAvcDecoderInstances().toDouble())
    }
  }

  override fun getThermalStatus(): Double {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return 0.0
    val power = reactApplicationContext.getSystemService(Context.POWER_SERVICE) as PowerManager
    return power.currentThermalStatus.toDouble()
  }

  override fun getBuildEnv(): String = BuildConfig.ISHARA_ENV

  // Reads the system's own view of the connection; no packet leaves the phone.
  override fun isOnline(): Boolean {
    val manager =
      reactApplicationContext.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
    val capabilities = manager.getNetworkCapabilities(manager.activeNetwork) ?: return false
    return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
      capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
  }

  // The manifest pins portrait; this overrides it at run time, only while a sign is full screen.
  override fun setLandscapeAllowed(allowed: Boolean) {
    val activity = reactApplicationContext.currentActivity ?: return
    activity.runOnUiThread {
      activity.requestedOrientation =
        if (allowed) ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        else ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
    }
  }

  override fun invalidate() {
    worker.shutdown()
    super.invalidate()
  }

  /** Max concurrent H.264 hardware decoder instances (low-end devices often allow 2–4). */
  private fun countHardwareAvcDecoderInstances(): Int {
    return try {
      MediaCodecList(MediaCodecList.REGULAR_CODECS).codecInfos
        .filter { !it.isEncoder && it.supportedTypes.any { t -> t.equals(AVC, ignoreCase = true) } }
        .filter { Build.VERSION.SDK_INT < Build.VERSION_CODES.Q || it.isHardwareAccelerated }
        .maxOfOrNull { it.getCapabilitiesForType(AVC).maxSupportedInstances } ?: 0
    } catch (e: Exception) {
      0
    }
  }

  companion object {
    const val NAME = NativeIsharaSecureSpec.NAME
    private const val E_KEY_LOST = "E_KEY_LOST"
    private const val E_KEY_VAULT = "E_KEY_VAULT"
    private const val E_PIN_HASH = "E_PIN_HASH"
    private const val PIN_HASH_BITS = 256
    private const val AVC = "video/avc"
  }
}

private fun ByteArray.toHex(): String = joinToString("") { "%02x".format(it) }

private fun String.hexToBytes(): ByteArray {
  require(length % 2 == 0) { "Hex string must have an even length" }
  return ByteArray(length / 2) { i -> substring(i * 2, i * 2 + 2).toInt(16).toByte() }
}

package org.isharaar.keystore

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import java.io.File
import java.security.KeyStore
import java.security.SecureRandom
import javax.crypto.AEADBadTagException
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/** Thrown when a wrapped DB key exists on disk but the Keystore can no longer unwrap it. */
class KeyLostException(message: String, cause: Throwable? = null) : Exception(message, cause)

/**
 * Holds the SQLCipher key for learner.db (Frontend Tech Doc FE-1.6).
 *
 * On first run we generate 32 random bytes, wrap them with an AES-256-GCM key that never
 * leaves the Android Keystore, and store only the wrapped blob in app-private no-backup
 * storage. The raw key exists in memory only while the database is being opened.
 */
internal class KeyVault(private val context: Context) {

  private val keyStore: KeyStore = KeyStore.getInstance(ANDROID_KEYSTORE).apply { load(null) }
  private val blobFile: File get() = File(context.noBackupFilesDir, BLOB_PATH)

  /** Returns the raw 32-byte DB key, creating it on first run. */
  @Synchronized
  fun getOrCreateDbKey(): ByteArray {
    val file = blobFile
    if (file.exists()) {
      val wrappingKey = keyStore.getKey(WRAP_ALIAS, null) as? SecretKey
        ?: throw KeyLostException("Wrapped DB key exists but the Keystore entry is gone")
      return unwrap(file.readBytes(), wrappingKey)
    }
    val raw = ByteArray(DB_KEY_BYTES).also { SecureRandom().nextBytes(it) }
    val wrapped = wrap(raw, getOrCreateWrappingKey())
    writeAtomically(file, wrapped)
    return raw
  }

  /** Deletes the wrapped key and its Keystore entry. Used for "fresh start" after key loss. */
  @Synchronized
  fun reset() {
    blobFile.delete()
    if (keyStore.containsAlias(WRAP_ALIAS)) keyStore.deleteEntry(WRAP_ALIAS)
  }

  private fun getOrCreateWrappingKey(): SecretKey {
    (keyStore.getKey(WRAP_ALIAS, null) as? SecretKey)?.let { return it }
    val generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, ANDROID_KEYSTORE)
    generator.init(
      KeyGenParameterSpec.Builder(
        WRAP_ALIAS,
        KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT,
      )
        .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
        .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
        .setKeySize(256)
        .setRandomizedEncryptionRequired(true)
        // No user authentication: shared family phones often have no screen lock, and the
        // learner must be able to open the app. Profile PINs are handled separately.
        .setUserAuthenticationRequired(false)
        .build(),
    )
    return generator.generateKey()
  }

  private fun wrap(raw: ByteArray, key: SecretKey): ByteArray {
    val cipher = Cipher.getInstance(TRANSFORMATION)
    cipher.init(Cipher.ENCRYPT_MODE, key)
    val iv = cipher.iv
    val sealed = cipher.doFinal(raw)
    return byteArrayOf(BLOB_VERSION, iv.size.toByte()) + iv + sealed
  }

  private fun unwrap(blob: ByteArray, key: SecretKey): ByteArray {
    if (blob.size < 2 || blob[0] != BLOB_VERSION) throw KeyLostException("Unknown key blob format")
    val ivLength = blob[1].toInt()
    val iv = blob.copyOfRange(2, 2 + ivLength)
    val sealed = blob.copyOfRange(2 + ivLength, blob.size)
    return try {
      val cipher = Cipher.getInstance(TRANSFORMATION)
      cipher.init(Cipher.DECRYPT_MODE, key, GCMParameterSpec(GCM_TAG_BITS, iv))
      cipher.doFinal(sealed)
    } catch (e: AEADBadTagException) {
      throw KeyLostException("Keystore key no longer matches the wrapped DB key", e)
    }
  }

  private fun writeAtomically(target: File, bytes: ByteArray) {
    target.parentFile?.mkdirs()
    val tmp = File(target.parentFile, "${target.name}.tmp")
    tmp.writeBytes(bytes)
    if (!tmp.renameTo(target)) {
      tmp.delete()
      throw IllegalStateException("Could not persist wrapped DB key")
    }
  }

  private companion object {
    const val ANDROID_KEYSTORE = "AndroidKeyStore"
    const val WRAP_ALIAS = "org.isharaar.learnerdb.wrap.v1"
    const val BLOB_PATH = "keys/learner-db.key"
    const val TRANSFORMATION = "AES/GCM/NoPadding"
    const val GCM_TAG_BITS = 128
    const val DB_KEY_BYTES = 32
    const val BLOB_VERSION: Byte = 1
  }
}

package org.isharaar.keystore

/** Thrown when a wrapped DB key exists on disk but the Keystore can no longer unwrap it. */
class KeyLostException(message: String, cause: Throwable? = null) : Exception(message, cause)

internal const val BLOB_VERSION: Byte = 1
internal const val GCM_MIN_IV_BYTES = 12
internal const val GCM_MAX_IV_BYTES = 16
internal const val GCM_TAG_BYTES = 16

internal class ParsedKeyBlob(val iv: ByteArray, val sealed: ByteArray)

internal fun encodeKeyBlob(iv: ByteArray, sealed: ByteArray): ByteArray =
  byteArrayOf(BLOB_VERSION, iv.size.toByte()) + iv + sealed

internal fun parseKeyBlob(blob: ByteArray): ParsedKeyBlob {
  if (blob.size < 2 || blob[0] != BLOB_VERSION) {
    throw KeyLostException("Unknown key blob format")
  }
  val ivLength = blob[1].toInt() and 0xFF
  if (ivLength !in GCM_MIN_IV_BYTES..GCM_MAX_IV_BYTES || blob.size < 2 + ivLength + GCM_TAG_BYTES) {
    throw KeyLostException("Malformed key blob")
  }
  return ParsedKeyBlob(
    iv = blob.copyOfRange(2, 2 + ivLength),
    sealed = blob.copyOfRange(2 + ivLength, blob.size),
  )
}

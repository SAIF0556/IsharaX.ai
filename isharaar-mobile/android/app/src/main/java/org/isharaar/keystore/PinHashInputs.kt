package org.isharaar.keystore

internal fun parsePinHashInputs(saltHex: String, iterations: Double): Pair<ByteArray, Int> {
  require(saltHex.isNotEmpty()) { "Salt must not be empty" }
  require(iterations.isFinite() && iterations >= 1.0 && iterations <= Int.MAX_VALUE.toDouble()) {
    "Iterations must be at least 1"
  }
  return saltHex.hexToBytes() to iterations.toInt()
}

internal fun ByteArray.toHex(): String = joinToString("") { "%02x".format(it) }

internal fun String.hexToBytes(): ByteArray {
  require(isNotEmpty() && length % 2 == 0) { "Hex string must be non-empty and have an even length" }
  return ByteArray(length / 2) { i ->
    val hi = this[i * 2].digitToInt(16)
    val lo = this[i * 2 + 1].digitToInt(16)
    ((hi shl 4) or lo).toByte()
  }
}

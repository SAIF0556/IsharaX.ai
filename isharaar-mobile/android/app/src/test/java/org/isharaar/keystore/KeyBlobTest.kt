package org.isharaar.keystore

import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Test

class KeyBlobTest {

  @Test
  fun roundTripsKeyBlob() {
    val iv = ByteArray(12) { it.toByte() }
    val sealed = ByteArray(48) { (it + 20).toByte() }
    val parsed = parseKeyBlob(encodeKeyBlob(iv, sealed))
    assertArrayEquals(iv, parsed.iv)
    assertArrayEquals(sealed, parsed.sealed)
  }

  @Test
  fun rejectsTruncatedOrWrongVersionBlobs() {
    assertThrows(KeyLostException::class.java) { parseKeyBlob(byteArrayOf()) }
    assertThrows(KeyLostException::class.java) { parseKeyBlob(byteArrayOf(2, 12) + ByteArray(32)) }
    assertThrows(KeyLostException::class.java) { parseKeyBlob(byteArrayOf(1, 12) + ByteArray(10)) }
    // IV length byte >= 0x80 would be negative if read as a signed Byte.
    assertThrows(KeyLostException::class.java) {
      parseKeyBlob(byteArrayOf(1, 0x80.toByte()) + ByteArray(144))
    }
  }

  @Test
  fun hexCodecRoundTripsAndValidatesInput() {
    val sample = byteArrayOf(0x00, 0x0f, 0xa5.toByte(), 0xff.toByte())
    assertEquals("000fa5ff", sample.toHex())
    assertArrayEquals(sample, "000fa5ff".hexToBytes())
    assertThrows(IllegalArgumentException::class.java) { "".hexToBytes() }
    assertThrows(IllegalArgumentException::class.java) { "abc".hexToBytes() }
    assertThrows(IllegalArgumentException::class.java) { "zz".hexToBytes() }
  }
}

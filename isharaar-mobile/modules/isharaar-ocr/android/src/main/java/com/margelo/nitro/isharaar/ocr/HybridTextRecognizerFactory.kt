package com.margelo.nitro.isharaar.ocr

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
@Keep
class HybridTextRecognizerFactory : HybridTextRecognizerFactorySpec() {
  @DoNotStrip
  @Keep
  override fun createLatinRecognizer(): HybridTextRecognizerSpec = HybridTextRecognizer(devanagari = false)

  @DoNotStrip
  @Keep
  override fun createDevanagariRecognizer(): HybridTextRecognizerSpec = HybridTextRecognizer(devanagari = true)
}

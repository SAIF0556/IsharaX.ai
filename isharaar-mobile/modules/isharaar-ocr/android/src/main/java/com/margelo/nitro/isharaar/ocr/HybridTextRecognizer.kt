package com.margelo.nitro.isharaar.ocr

import android.graphics.Matrix
import android.graphics.PixelFormat
import android.graphics.RectF
import android.os.SystemClock
import androidx.annotation.OptIn
import androidx.camera.core.ExperimentalGetImage
import com.google.android.gms.tasks.Tasks
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.Text
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.devanagari.DevanagariTextRecognizerOptions
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import com.margelo.nitro.camera.HybridFrameSpec
import com.margelo.nitro.camera.public.NativeFrame
import java.util.concurrent.CancellationException

/**
 * Holds exactly one ML Kit TextRecognizer for the scanner's lifetime (FE-1.9 step 1).
 *
 * Returns only word elements, in CAMERA SENSOR coordinates: the coordinate space CameraX
 * shares between the analysis frame and the preview. JS maps them onto the preview with
 * `convertCameraPointToViewPoint`, which stays exact even when the preview (e.g. 4:3,
 * cropped to fill) and the analysis frame (16:9) show different parts of the sensor.
 * Frames are never copied or persisted: ML Kit reads the camera's YUV Image in place.
 *
 * Deviation from the tech doc: we do NOT use `Tasks.await(task, 120, ms)`. A timeout
 * returns control to the worklet, which then disposes the frame while ML Kit may still be
 * reading its Image (use-after-close crash). Instead we await completion, report
 * `latencyMs`, and the JS throttle drops the OCR rate when p95 exceeds 150 ms (step 6).
 * `dropFramesWhileBusy` keeps the preview smooth while a recognition is in flight.
 */
class HybridTextRecognizer(devanagari: Boolean = false) : HybridTextRecognizerSpec() {

  private val recognizer =
    if (devanagari) TextRecognition.getClient(DevanagariTextRecognizerOptions.Builder().build())
    else TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)

  // Set by dispose(). The scanner can unmount while a frame is still being recognised on the
  // frame thread; after that, recognition quietly returns no words instead of throwing.
  @Volatile private var closed = false

  @OptIn(ExperimentalGetImage::class)
  override fun recognize(frame: HybridFrameSpec, roi: OcrRect): OcrResult {
    val started = SystemClock.elapsedRealtime()
    if (closed) return SHUTTING_DOWN
    val nativeFrame = frame as? NativeFrame ?: throw Error("Frame is not a NativeFrame")
    val imageInfo = nativeFrame.image.imageInfo
    val rotation = imageInfo.rotationDegrees

    val input =
      if (nativeFrame.image.format == PixelFormat.RGBA_8888) {
        // ML Kit cannot wrap an RGBA android.media.Image. The scanner requests YUV, so this
        // path only runs on unusual devices.
        InputImage.fromBitmap(nativeFrame.image.toBitmap(), rotation)
      } else {
        val mediaImage = nativeFrame.image.image ?: throw Error("Frame has no underlying Image")
        InputImage.fromMediaImage(mediaImage, rotation)
      }

    val uprightToSensor = uprightToSensorMatrix(
      bufferWidth = nativeFrame.image.width.toFloat(),
      bufferHeight = nativeFrame.image.height.toFloat(),
      rotationDegrees = rotation,
      sensorToBuffer = imageInfo.sensorToBufferTransformMatrix,
    )

    val text =
      try {
        Tasks.await(recognizer.process(input))
      } catch (e: CancellationException) {
        return SHUTTING_DOWN
      } catch (e: Exception) {
        if (closed) return SHUTTING_DOWN
        throw e
      }

    return OcrResult(
      words = collectWords(text, uprightToSensor, roi),
      latencyMs = (SystemClock.elapsedRealtime() - started).toDouble(),
    )
  }

  /**
   * ML Kit reports boxes in the upright image (the buffer rotated clockwise by
   * `rotationDegrees`). Undo that rotation to get buffer pixels, then apply the inverse of
   * CameraX's sensor→buffer transform to reach sensor coordinates.
   */
  private fun uprightToSensorMatrix(
    bufferWidth: Float,
    bufferHeight: Float,
    rotationDegrees: Int,
    sensorToBuffer: Matrix,
  ): Matrix {
    val bufferToUpright = Matrix().apply {
      postRotate(rotationDegrees.toFloat())
      when (rotationDegrees) {
        90 -> postTranslate(bufferHeight, 0f)
        180 -> postTranslate(bufferWidth, bufferHeight)
        270 -> postTranslate(0f, bufferWidth)
      }
    }
    val uprightToBuffer = Matrix().also { bufferToUpright.invert(it) }
    val bufferToSensor = Matrix().also { sensorToBuffer.invert(it) }
    return Matrix().apply { setConcat(bufferToSensor, uprightToBuffer) }
  }

  private fun collectWords(text: Text, uprightToSensor: Matrix, roi: OcrRect): Array<OcrWord> {
    val out = ArrayList<OcrWord>(64)
    val hasRoi = roi.width > 0 && roi.height > 0
    val rect = RectF()
    var lineIndex = 0
    for (block in text.textBlocks) {
      for (line in block.lines) {
        for (element in line.elements) {
          val box = element.boundingBox ?: continue
          rect.set(box)
          uprightToSensor.mapRect(rect)
          if (hasRoi) {
            val cx = rect.centerX()
            val cy = rect.centerY()
            if (cx < roi.x || cx > roi.x + roi.width || cy < roi.y || cy > roi.y + roi.height) continue
          }
          out.add(
            OcrWord(
              text = element.text,
              x = rect.left.toDouble(),
              y = rect.top.toDouble(),
              width = rect.width().toDouble(),
              height = rect.height().toDouble(),
              confidence = element.confidence.toDouble(),
              lineIndex = lineIndex.toDouble(),
            ),
          )
          if (out.size >= MAX_WORDS) return out.toTypedArray()
        }
        lineIndex++
      }
    }
    return out.toTypedArray()
  }

  override fun dispose() {
    closed = true
    super.dispose()
    recognizer.close()
  }

  private companion object {
    // A dense textbook page has ~250 words; we cap what crosses into JS per frame.
    const val MAX_WORDS = 120
    val SHUTTING_DOWN = OcrResult(words = emptyArray(), latencyMs = -1.0)
  }
}

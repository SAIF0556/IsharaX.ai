package org.isharaar.books

import android.app.Activity
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.pdf.PdfRenderer
import android.net.Uri
import android.os.ParcelFileDescriptor
import android.provider.OpenableColumns
import com.facebook.fbreact.specs.NativeIsharaBooksSpec
import com.facebook.react.bridge.ActivityEventListener
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap
import com.google.android.gms.tasks.Tasks
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.TextRecognizer
import com.google.mlkit.vision.text.devanagari.DevanagariTextRecognizerOptions
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import java.io.File
import java.io.IOException
import java.security.MessageDigest
import java.util.UUID
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicLong

/**
 * App-local TurboModule for the Books reader. Spec: src/native/NativeIsharaBooks.ts.
 *
 * Everything runs off the JS thread. Nothing here touches the network: books arrive through
 * Android's document picker (or are downloaded by the app into `books/`, then checked by
 * `describePdf`), are kept in app-private storage and are read from there.
 * File names and page content are never logged.
 */
class IsharaBooksModule(reactContext: ReactApplicationContext) : NativeIsharaBooksSpec(reactContext) {

  // PdfRenderer allows one open page at a time, so renders and OCR share one thread.
  private val renderWorker: ExecutorService = Executors.newSingleThreadExecutor { r ->
    Thread(r, "ishara-books-render").apply { isDaemon = true }
  }
  // Copying a large PDF must not queue page renders behind it.
  private val importWorker: ExecutorService = Executors.newSingleThreadExecutor { r ->
    Thread(r, "ishara-books-import").apply { isDaemon = true }
  }

  private val filesRoot: File get() = reactApplicationContext.filesDir
  private val booksDir: File get() = File(filesRoot, BOOKS_DIR)
  private val renderDir: File get() = File(reactApplicationContext.cacheDir, BOOKS_DIR)

  @Volatile private var recognizerClient: TextRecognizer? = null

  @Volatile private var devanagariClient: TextRecognizer? = null

  private fun recognizer(): TextRecognizer =
    recognizerClient ?: synchronized(this) {
      recognizerClient ?: TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS).also { recognizerClient = it }
    }

  private fun devanagariRecognizer(): TextRecognizer =
    devanagariClient ?: synchronized(this) {
      devanagariClient
        ?: TextRecognition.getClient(DevanagariTextRecognizerOptions.Builder().build()).also { devanagariClient = it }
    }

  private var pickerPromise: Promise? = null

  // Progress of the import in flight, polled from JS. Only the import thread writes the counters.
  private val copiedBytes = AtomicLong(0)
  private val totalBytes = AtomicLong(0)
  @Volatile private var cancelRequested = false

  private val activityListener = object : ActivityEventListener {
    override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
      if (requestCode != REQUEST_PICK) return
      val promise = pickerPromise ?: return
      pickerPromise = null
      val uri = data?.data
      if (resultCode != Activity.RESULT_OK || uri == null) {
        promise.reject(E_CANCELLED, "No file was chosen")
        return
      }
      importWorker.execute { importFrom(uri, promise) }
    }

    override fun onNewIntent(intent: Intent) = Unit
  }

  init {
    reactContext.addActivityEventListener(activityListener)
  }

  override fun pickAndImportPdf(promise: Promise) {
    val activity = reactApplicationContext.currentActivity
    if (activity == null) {
      promise.reject(E_IMPORT, "No foreground activity")
      return
    }
    if (pickerPromise != null) {
      promise.reject(E_IMPORT, "A file picker is already open")
      return
    }
    pickerPromise = promise
    val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
      addCategory(Intent.CATEGORY_OPENABLE)
      type = "application/pdf"
    }
    try {
      activity.startActivityForResult(intent, REQUEST_PICK)
    } catch (e: Exception) {
      pickerPromise = null
      promise.reject(E_IMPORT, e.message, e)
    }
  }

  private fun importFrom(uri: Uri, promise: Promise) {
    val resolver = reactApplicationContext.contentResolver
    var target: File? = null
    try {
      var displayName = "book.pdf"
      var declaredSize = -1L
      resolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE), null, null, null)?.use { c ->
        if (c.moveToFirst()) {
          c.getString(0)?.let { displayName = it.substringAfterLast('/') }
          if (!c.isNull(1)) declaredSize = c.getLong(1)
        }
      }
      booksDir.mkdirs()
      copiedBytes.set(0)
      totalBytes.set(if (declaredSize > 0) declaredSize else 0)
      cancelRequested = false
      // Leave headroom so a large import cannot fill the phone.
      if (declaredSize > 0 && declaredSize + MIN_FREE_AFTER_IMPORT > booksDir.usableSpace) {
        promise.reject(E_NO_SPACE, "Not enough free storage")
        return
      }
      val name = "${UUID.randomUUID()}.pdf"
      target = File(booksDir, name)
      val input = resolver.openInputStream(uri) ?: throw IOException("Cannot open the chosen file")
      val buffer = ByteArray(COPY_BUFFER)
      var cancelled = false
      input.use { src ->
        target.outputStream().use { dst ->
          while (true) {
            if (cancelRequested) {
              cancelled = true
              break
            }
            val read = src.read(buffer)
            if (read < 0) break
            dst.write(buffer, 0, read)
            copiedBytes.addAndGet(read.toLong())
          }
        }
      }
      if (cancelled) {
        // Never keep half a book.
        target.delete()
        promise.reject(E_CANCELLED, "Adding the book was stopped")
        return
      }

      val pageCount = try {
        openRenderer(target).closing { it.pageCount }
      } catch (e: SecurityException) {
        target.delete()
        promise.reject(E_PASSWORD, "This PDF is password protected")
        return
      } catch (e: Exception) {
        target.delete()
        promise.reject(E_NOT_PDF, "This file is not a readable PDF")
        return
      }
      if (pageCount <= 0) {
        target.delete()
        promise.reject(E_NOT_PDF, "This PDF has no pages")
        return
      }
      promise.resolve(
        Arguments.createMap().apply {
          putString("path", "$BOOKS_DIR/$name")
          putInt("pageCount", pageCount)
          putDouble("sizeBytes", target.length().toDouble())
          putString("displayName", displayName)
        },
      )
    } catch (e: Exception) {
      target?.delete()
      val full = e is IOException && e.message?.contains("ENOSPC") == true
      promise.reject(if (full) E_NO_SPACE else E_IMPORT, e.message, e)
    }
  }

  override fun listBundledBooks(promise: Promise) {
    importWorker.execute {
      try {
        val names = (reactApplicationContext.assets.list(ASSET_BOOKS_DIR) ?: emptyArray()).filter { it.endsWith(".pdf") }.sorted()
        promise.resolve(Arguments.createArray().apply { names.forEach { pushString(it) } })
      } catch (e: Exception) {
        promise.reject(E_IMPORT, e.message, e)
      }
    }
  }

  override fun installBundledBook(name: String, promise: Promise) {
    importWorker.execute {
      var tmp: File? = null
      try {
        // A bare file name only: nothing that could point outside assets/books or books/.
        require(BUNDLED_NAME.matches(name)) { "Not a bundled book name" }
        booksDir.mkdirs()
        val target = File(booksDir, "bundled-$name")
        if (!target.isFile || target.length() == 0L) {
          val part = File(booksDir, "bundled-$name.part")
          tmp = part
          reactApplicationContext.assets.open("$ASSET_BOOKS_DIR/$name").use { src ->
            part.outputStream().use { dst -> src.copyTo(dst, COPY_BUFFER) }
          }
          if (!part.renameTo(target)) throw IOException("Cannot keep the bundled book")
        }
        val pageCount = try {
          openRenderer(target).closing { it.pageCount }
        } catch (e: Exception) {
          target.delete()
          promise.reject(E_NOT_PDF, "This file is not a readable PDF")
          return@execute
        }
        if (pageCount <= 0) {
          target.delete()
          promise.reject(E_NOT_PDF, "This PDF has no pages")
          return@execute
        }
        promise.resolve(
          Arguments.createMap().apply {
            putString("path", "$BOOKS_DIR/bundled-$name")
            putInt("pageCount", pageCount)
            putDouble("sizeBytes", target.length().toDouble())
            putString("displayName", name)
          },
        )
      } catch (e: java.io.FileNotFoundException) {
        tmp?.delete()
        promise.reject(E_IMPORT, "No such bundled book", e)
      } catch (e: Exception) {
        tmp?.delete()
        val full = e is IOException && e.message?.contains("ENOSPC") == true
        promise.reject(if (full) E_NO_SPACE else E_IMPORT, e.message, e)
      }
    }
  }

  override fun describePdf(path: String, promise: Promise) {
    renderWorker.execute {
      try {
        val file = resolveBookFile(path)
        if (!file.isFile) {
          promise.reject(E_IMPORT, "No such file")
          return@execute
        }
        val pageCount = try {
          openRenderer(file).closing { it.pageCount }
        } catch (e: SecurityException) {
          promise.reject(E_PASSWORD, "This PDF is password protected")
          return@execute
        } catch (e: Exception) {
          promise.reject(E_NOT_PDF, "This file is not a readable PDF")
          return@execute
        }
        if (pageCount <= 0) {
          promise.reject(E_NOT_PDF, "This PDF has no pages")
          return@execute
        }
        promise.resolve(
          Arguments.createMap().apply {
            putString("path", path)
            putInt("pageCount", pageCount)
            putDouble("sizeBytes", file.length().toDouble())
            putString("displayName", file.name)
          },
        )
      } catch (e: Exception) {
        promise.reject(E_IMPORT, e.message, e)
      }
    }
  }

  override fun renderPage(path: String, pageIndex: Double, widthPx: Double, promise: Promise) {
    renderWorker.execute {
      try {
        val pdf = resolveBookFile(path)
        val index = pageIndex.toInt()
        val width = widthPx.toInt().coerceIn(MIN_RENDER_WIDTH, MAX_RENDER_WIDTH)
        renderDir.mkdirs()
        val cacheFile = File(renderDir, "${sha1(path)}_${index}_$width.jpg")

        if (!cacheFile.exists()) {
          openRenderer(pdf).closing { renderer ->
            require(index in 0 until renderer.pageCount) { "Page $index is out of range" }
            renderer.openPage(index).closing { page ->
              val scale = width.toFloat() / page.width
              val height = (page.height * scale).toInt().coerceAtLeast(1)
              require(width.toLong() * height <= MAX_RENDER_PIXELS) { "Page is too large to render" }
              val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
              try {
                bitmap.eraseColor(Color.WHITE) // PdfRenderer leaves the background transparent
                page.render(bitmap, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
                val temp = File(renderDir, "${cacheFile.name}.tmp")
                val ok = temp.outputStream().use { bitmap.compress(Bitmap.CompressFormat.JPEG, JPEG_QUALITY, it) }
                if (!ok || !temp.renameTo(cacheFile)) {
                  temp.delete()
                  throw IOException("Cannot cache page")
                }
              } finally {
                bitmap.recycle()
              }
            }
          }
        }
        val bounds = android.graphics.BitmapFactory.Options().apply { inJustDecodeBounds = true }
        android.graphics.BitmapFactory.decodeFile(cacheFile.path, bounds)
        if (bounds.outWidth <= 0 || bounds.outHeight <= 0) {
          cacheFile.delete()
          throw IOException("Rendered page unreadable")
        }
        promise.resolve(
          Arguments.createMap().apply {
            putString("imagePath", cacheFile.path)
            putInt("width", bounds.outWidth)
            putInt("height", bounds.outHeight)
          },
        )
      } catch (e: Exception) {
        promise.reject(E_RENDER, e.message, e)
      }
    }
  }

  override fun recognizeWords(imagePath: String, script: String, promise: Promise) {
    renderWorker.execute {
      try {
        val image = File(imagePath)
        // Only images this module rendered may be recognised.
        require(image.canonicalPath.startsWith(renderDir.canonicalPath + File.separator)) { "Not a rendered page" }
        val client = if (script == "devanagari") devanagariRecognizer() else recognizer()
        val text = Tasks.await(client.process(InputImage.fromFilePath(reactApplicationContext, Uri.fromFile(image))))
        val out: WritableArray = Arguments.createArray()
        var count = 0
        loop@ for (block in text.textBlocks) for (line in block.lines) for (element in line.elements) {
          val box = element.boundingBox ?: continue
          out.pushMap(
            Arguments.createMap().apply {
              putString("text", element.text)
              putDouble("x", box.left.toDouble())
              putDouble("y", box.top.toDouble())
              putDouble("width", box.width().toDouble())
              putDouble("height", box.height().toDouble())
            },
          )
          if (++count >= MAX_WORDS_PER_PAGE) break@loop
        }
        promise.resolve(out)
      } catch (e: Exception) {
        promise.reject(E_OCR, e.message, e)
      }
    }
  }

  override fun deleteBook(path: String, promise: Promise) {
    importWorker.execute {
      try {
        val pdf = resolveBookFile(path)
        val prefix = "${sha1(path)}_"
        renderDir.listFiles { f -> f.name.startsWith(prefix) }?.forEach { it.delete() }
        pdf.delete()
        promise.resolve(null)
      } catch (e: Exception) {
        promise.reject(E_IMPORT, e.message, e)
      }
    }
  }

  override fun getImportProgress(): WritableMap =
    Arguments.createMap().apply {
      putDouble("copiedBytes", copiedBytes.get().toDouble())
      putDouble("totalBytes", totalBytes.get().toDouble())
    }

  override fun cancelImport() {
    cancelRequested = true
  }

  override fun getFreeBytes(): Double {
    booksDir.mkdirs()
    return booksDir.usableSpace.toDouble()
  }

  override fun invalidate() {
    reactApplicationContext.removeActivityEventListener(activityListener)
    renderWorker.shutdown()
    importWorker.shutdown()
    recognizerClient?.close()
    devanagariClient?.close()
    super.invalidate()
  }

  /** Resolves a relative `books/<file>` path, refusing anything that escapes the books folder. */
  private fun resolveBookFile(path: String): File =
    org.isharaar.books.resolveBookFile(filesRoot, booksDir, path)

  // PdfRenderer and PdfRenderer.Page are AutoCloseable only on recent Android; minSdk is 26,
  // so close them explicitly rather than with Kotlin's `use`.
  private inline fun <T> PdfRenderer.closing(block: (PdfRenderer) -> T): T =
    try { block(this) } finally { close() }

  private inline fun <T> PdfRenderer.Page.closing(block: (PdfRenderer.Page) -> T): T =
    try { block(this) } finally { close() }

  private fun openRenderer(file: File): PdfRenderer {
    val pfd = ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY)
    return try {
      PdfRenderer(pfd)
    } catch (e: Throwable) {
      pfd.close()
      throw e
    }
  }

  private fun sha1(value: String): String =
    MessageDigest.getInstance("SHA-1").digest(value.toByteArray()).joinToString("") { "%02x".format(it) }.take(16)

  companion object {
    const val NAME = NativeIsharaBooksSpec.NAME
    private const val BOOKS_DIR = "books"
    private const val ASSET_BOOKS_DIR = "books"
    private val BUNDLED_NAME = Regex("[A-Za-z0-9_-]{1,40}\\.pdf")
    private const val REQUEST_PICK = 7311
    private const val COPY_BUFFER = 256 * 1024
    private const val MIN_FREE_AFTER_IMPORT = 200L * 1024 * 1024
    private const val MIN_RENDER_WIDTH = 200
    private const val MAX_RENDER_WIDTH = 2400
    private const val MAX_RENDER_PIXELS = 12_000_000L
    private const val JPEG_QUALITY = 90
    private const val MAX_WORDS_PER_PAGE = 1500
    private const val E_CANCELLED = "E_CANCELLED"
    private const val E_NOT_PDF = "E_NOT_PDF"
    private const val E_PASSWORD = "E_PASSWORD"
    private const val E_NO_SPACE = "E_NO_SPACE"
    private const val E_IMPORT = "E_IMPORT"
    private const val E_RENDER = "E_RENDER"
    private const val E_OCR = "E_OCR"
  }
}

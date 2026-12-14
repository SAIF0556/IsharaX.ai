package org.isharaar.books

import java.io.File

/** Resolves a relative `books/<file>` path, refusing anything that escapes the books folder. */
internal fun resolveBookFile(filesRoot: File, booksDir: File, path: String): File {
  val file = File(filesRoot, path).canonicalFile
  require(file.path.startsWith(booksDir.canonicalPath + File.separator)) {
    "Path is outside the books folder"
  }
  return file
}

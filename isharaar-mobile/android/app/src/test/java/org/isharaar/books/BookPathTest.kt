package org.isharaar.books

import java.io.File
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder

class BookPathTest {

  @get:Rule
  val tempFolder = TemporaryFolder()

  @Test
  fun resolvesValidRelativeBookPath() {
    val root = tempFolder.newFolder("files")
    val booksDir = File(root, "books").apply { mkdirs() }
    val resolved = resolveBookFile(root, booksDir, "books/chapter1.pdf")
    assertEquals(File(booksDir, "chapter1.pdf").canonicalPath, resolved.path)
  }

  @Test
  fun rejectsTraversalAbsoluteAndBooksRootPaths() {
    val root = tempFolder.newFolder("files")
    val booksDir = File(root, "books").apply { mkdirs() }
    for (bad in listOf("../x.pdf", "books/../../databases/learner.db", "/abs/path", "books")) {
      assertThrows(IllegalArgumentException::class.java) {
        resolveBookFile(root, booksDir, bad)
      }
    }
  }
}

/**
 * Codegen spec for the app-local TurboModule implemented in
 * android/app/src/main/java/org/isharaar/books/IsharaBooksModule.kt.
 *
 * Do not import this file from features. Use `@/features/books/booksNative` instead, which adds
 * typed errors and keeps the native surface in one place.
 *
 * Book paths are RELATIVE to the app's private files directory (for example `books/<id>.pdf`), and
 * the module refuses any book path that resolves outside `books/`. A saved scan's photo is kept as
 * `scans/<uuid>.jpg`, relative in the same way; scan methods refuse anything outside `scans/`.
 */
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export type ImportedPdf = {
  /** `books/<uuid>.pdf`, relative to the private files directory. */
  path: string;
  pageCount: number;
  sizeBytes: number;
  /** The picked file's display name, without its folder. */
  displayName: string;
};

export type RenderedPage = {
  /** Absolute path of the rendered image in the app's private cache. */
  imagePath: string;
  width: number;
  height: number;
};

/** One recognised word in the pixel space of the rendered image. */
export type RecognisedWord = {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

/** A photo picked for the scanner, copied into the app's private cache. */
export type PickedImage = {
  /** Absolute path of the copy: upright, longest side at most about 2000 px, no metadata. */
  path: string;
  width: number;
  height: number;
};

export type ImportProgress = {
  copiedBytes: number;
  /** 0 when the picked file did not report its size. */
  totalBytes: number;
};

export interface Spec extends TurboModule {
  /**
   * Opens Android's document picker (no storage permission needed), copies the chosen PDF into
   * app-private storage and validates it.
   * Rejects: `E_CANCELLED` (picker dismissed), `E_NOT_PDF`, `E_PASSWORD` (protected PDF),
   * `E_NO_SPACE` (not enough free storage), `E_IMPORT` (anything else).
   */
  pickAndImportPdf(): Promise<ImportedPdf>;
  /**
   * Checks a PDF that is already in `books/` (for example a downloaded textbook) and reports its page
   * count. Rejects `E_NOT_PDF`, `E_PASSWORD` or `E_IMPORT` (no such file). The file is left in place.
   */
  describePdf(path: string): Promise<ImportedPdf>;
  /** File names of the textbook PDFs bundled in the app (`assets/books/`). Empty if none were bundled. */
  listBundledBooks(): Promise<ReadonlyArray<string>>;
  /**
   * Copies one bundled PDF into `books/bundled-<name>` (skipped if it is already there) and checks it.
   * Rejects `E_NOT_PDF`, `E_NO_SPACE` or `E_IMPORT` (no such bundled file). Resolves like `describePdf`.
   */
  installBundledBook(name: string): Promise<ImportedPdf>;
  /** Bytes copied so far by the import in flight. Cheap: poll it a few times a second. */
  getImportProgress(): ImportProgress;
  /** Stops the import in flight and deletes the partly copied file; it rejects `E_CANCELLED`. */
  cancelImport(): void;
  /**
   * Renders one page, fit to `widthPx`, on a white background. Results are cached on disk, so
   * a repeat call with the same arguments is cheap. Rejects `E_RENDER`.
   */
  renderPage(
    path: string,
    pageIndex: number,
    widthPx: number,
  ): Promise<RenderedPage>;
  /**
   * OCR on a rendered page image, a photo copied by `pickImageForOcr`, or a saved scan's photo
   * (absolute path), with the Latin or Devanagari recogniser. Rejects `E_OCR`.
   */
  recognizeWords(imagePath: string, script: string): Promise<ReadonlyArray<RecognisedWord>>;
  /**
   * Opens the Android Photo Picker (no storage permission; the system document picker where the
   * Photo Picker is unavailable) and copies the chosen image into the private cache, upright and
   * downscaled, with its metadata removed. The copy can be passed to `recognizeWords`.
   * Rejects: `E_CANCELLED` (picker dismissed), `E_NOT_IMAGE` (unreadable or too large picture),
   * `E_NO_SPACE`, `E_IMPORT` (anything else).
   */
  pickImageForOcr(): Promise<PickedImage>;
  /** Deletes a copy made by `pickImageForOcr`; refuses any other path. Resolves if it is already gone. */
  deleteOcrImage(path: string): Promise<void>;
  /**
   * Keeps a photo copied by `pickImageForOcr` as a saved scan: copies it into private files storage
   * and resolves its path relative to the private files directory (`scans/<uuid>.jpg`). Refuses any
   * other path. Rejects `E_NO_SPACE` or `E_IMPORT`. The cache copy is still deleted by its owner.
   */
  keepScanImage(path: string): Promise<string>;
  /** Deletes a saved scan's photo (`scans/<file>`); refuses any other path. Resolves if it is already gone. */
  deleteScanImage(path: string): Promise<void>;
  /** Deletes the PDF and every cached render of it. Resolves even if the file is already gone. */
  deleteBook(path: string): Promise<void>;
  /** Free bytes in the private files directory. */
  getFreeBytes(): number;
}

export default TurboModuleRegistry.getEnforcing<Spec>('IsharaBooks');

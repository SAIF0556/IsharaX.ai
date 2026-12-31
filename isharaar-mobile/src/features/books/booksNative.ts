/**
 * The only file that talks to the native Books module (src/native/NativeIsharaBooks.ts).
 * Turns native promise rejections into one typed error, so screens never inspect error codes.
 */
import NativeIsharaBooks, {
  type ImportedPdf,
  type PickedImage,
  type RecognisedWord,
  type RenderedPage,
} from '@/native/NativeIsharaBooks';

export type BooksErrorCode =
  | 'cancelled'
  | 'notPdf'
  | 'notImage'
  | 'password'
  | 'noSpace'
  | 'import'
  | 'render'
  | 'ocr';

export class BooksError extends Error {
  constructor(readonly code: BooksErrorCode, message: string) {
    super(message);
    this.name = 'BooksError';
  }
}

const CODES: Record<string, BooksErrorCode> = {
  E_CANCELLED: 'cancelled',
  E_NOT_PDF: 'notPdf',
  E_NOT_IMAGE: 'notImage',
  E_PASSWORD: 'password',
  E_NO_SPACE: 'noSpace',
  E_IMPORT: 'import',
  E_RENDER: 'render',
  E_OCR: 'ocr',
};

async function call<T>(
  fallback: BooksErrorCode,
  run: () => Promise<T>,
): Promise<T> {
  try {
    return await run();
  } catch (error) {
    const nativeCode = (error as { code?: unknown }).code;
    const code =
      typeof nativeCode === 'string' ? CODES[nativeCode] ?? fallback : fallback;
    throw new BooksError(
      code,
      error instanceof Error ? error.message : String(error),
    );
  }
}

export type { ImportedPdf, PickedImage, RecognisedWord, RenderedPage };

export const booksNative = {
  pickAndImportPdf: () =>
    call('import', () => NativeIsharaBooks.pickAndImportPdf()),
  describePdf: (path: string) => call('import', () => NativeIsharaBooks.describePdf(path)),
  listBundledBooks: () => call('import', () => NativeIsharaBooks.listBundledBooks()),
  installBundledBook: (name: string) => call('import', () => NativeIsharaBooks.installBundledBook(name)),
  renderPage: (path: string, pageIndex: number, widthPx: number) =>
    call('render', () =>
      NativeIsharaBooks.renderPage(path, pageIndex, widthPx),
    ),
  recognizeWords: (imagePath: string, script: 'latin' | 'devanagari' = 'latin') =>
    call('ocr', () => NativeIsharaBooks.recognizeWords(imagePath, script)),
  deleteBook: (path: string) =>
    call('import', () => NativeIsharaBooks.deleteBook(path)),
  /** A photo from the gallery, copied for OCR; `null` when the learner closes the picker. */
  pickImageForOcr: async (): Promise<PickedImage | null> => {
    try {
      return await call('import', () => NativeIsharaBooks.pickImageForOcr());
    } catch (error) {
      if (error instanceof BooksError && error.code === 'cancelled') {
        return null;
      }
      throw error;
    }
  },
  deleteOcrImage: (path: string) =>
    call('import', () => NativeIsharaBooks.deleteOcrImage(path)),
  /** Keeps a picked photo as a saved scan; resolves `scans/<uuid>.jpg` (relative to private files). */
  keepScanImage: (path: string) =>
    call('import', () => NativeIsharaBooks.keepScanImage(path)),
  deleteScanImage: (path: string) =>
    call('import', () => NativeIsharaBooks.deleteScanImage(path)),
  getFreeBytes: () => NativeIsharaBooks.getFreeBytes(),
  getImportProgress: () => NativeIsharaBooks.getImportProgress(),
  cancelImport: () => NativeIsharaBooks.cancelImport(),
};

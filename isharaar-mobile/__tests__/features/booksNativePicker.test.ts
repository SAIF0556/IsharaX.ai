/** W-5: the JS side of the Books module's photo picker. */
import { BooksError, booksNative } from '@/features/books/booksNative';

const mockPickImage = jest.fn();
const mockDeleteImage = jest.fn();
jest.mock('@/native/NativeIsharaBooks', () => ({
  __esModule: true,
  default: {
    pickImageForOcr: () => mockPickImage(),
    deleteOcrImage: (path: string) => mockDeleteImage(path),
  },
}));

const nativeError = (code: string) => Object.assign(new Error(code), { code });

beforeEach(() => {
  mockPickImage.mockReset();
  mockDeleteImage.mockReset();
});

describe('booksNative photo picker', () => {
  it('passes the copied photo through', async () => {
    const photo = { path: '/cache/books/picked/a.jpg', width: 2000, height: 1500 };
    mockPickImage.mockResolvedValue(photo);
    await expect(booksNative.pickImageForOcr()).resolves.toEqual(photo);
  });

  it('resolves null when the picker is closed without a photo', async () => {
    mockPickImage.mockRejectedValue(nativeError('E_CANCELLED'));
    await expect(booksNative.pickImageForOcr()).resolves.toBeNull();
  });

  it('turns other failures into typed errors', async () => {
    mockPickImage.mockRejectedValue(nativeError('E_NOT_IMAGE'));
    await expect(booksNative.pickImageForOcr()).rejects.toEqual(expect.objectContaining({ code: 'notImage' }));
    mockPickImage.mockRejectedValue(new Error('boom'));
    const error = await booksNative.pickImageForOcr().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(BooksError);
    expect((error as BooksError).code).toBe('import');
  });

  it('deletes a copy by its path', async () => {
    mockDeleteImage.mockResolvedValue(undefined);
    await booksNative.deleteOcrImage('/cache/books/picked/a.jpg');
    expect(mockDeleteImage).toHaveBeenCalledWith('/cache/books/picked/a.jpg');
  });
});

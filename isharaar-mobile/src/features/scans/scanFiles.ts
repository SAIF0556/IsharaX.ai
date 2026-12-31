/**
 * Where a saved scan's photo lives. The database keeps it relative to the app's private files
 * directory (`scans/<uuid>.jpg`), like a book's PDF, and it is resolved here when it is shown.
 */
import { File, Paths } from 'expo-file-system';

/** The absolute file path (no `file://`) of a saved scan's photo. */
export function scanImageAbsolutePath(relative: string): string {
  return decodeURIComponent(new File(Paths.document, relative).uri.replace(/^file:\/\//, ''));
}

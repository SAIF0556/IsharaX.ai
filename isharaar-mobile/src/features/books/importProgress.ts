/** Percentage of an import that is done, or null while the total size is unknown. */
export function importPercent(
  copiedBytes: number,
  totalBytes: number,
): number | null {
  if (!(totalBytes > 0) || !(copiedBytes >= 0)) {
    return null;
  }
  return Math.min(100, Math.floor((copiedBytes / totalBytes) * 100));
}

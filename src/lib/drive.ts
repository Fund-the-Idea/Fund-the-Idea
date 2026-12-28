/**
 * Converts a Google Drive share URL (or direct image URL) into a renderable image src.
 * Returns null if the input is empty or invalid.
 */
export function resolveDriveImageUrl(driveLink?: string | null): string | null {
  if (!driveLink) return null;
  const trimmed = driveLink.trim();
  if (!trimmed) return null;

  // Match /file/d/<ID>/...
  const filePathMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (filePathMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${filePathMatch[1]}&sz=w1600`;
  }

  // Match ?id=<ID> or &id=<ID> on drive.google.com (open, uc, thumbnail)
  if (trimmed.includes('drive.google.com')) {
    const queryIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (queryIdMatch?.[1]) {
      return `https://drive.google.com/thumbnail?id=${queryIdMatch[1]}&sz=w1600`;
    }
  }

  // Already a googleusercontent or direct image URL
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return null;
}

export const SITE_BRAND = "FARREL.DEV";

export function getSiteUrl(): URL {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (rawUrl) {
    try {
      return new URL(rawUrl);
    } catch {
      // Fall back to localhost when NEXT_PUBLIC_SITE_URL is malformed
    }
  }
  return new URL("http://localhost:3000");
}

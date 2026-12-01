import { LOCALE_COOKIE_NAME, type Locale } from "@/i18n/config";

export function persistLocalePreference(targetLocale: Locale): void {
  if (typeof document === "undefined") {
    return;
  }
  const doc = document;
  doc.cookie = `${LOCALE_COOKIE_NAME}=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
}

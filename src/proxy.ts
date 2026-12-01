import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  LOCALE_COOKIE_NAME,
  locales,
  type Locale,
} from "@/i18n/config";

function resolvePreferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    const preferences = acceptLanguage
      .split(",")
      .map((part) => {
        const [rawTag, rawQuality] = part.trim().split(";q=");
        const quality = rawQuality ? Number.parseFloat(rawQuality) : 1;
        return {
          tag: rawTag.toLowerCase(),
          quality: Number.isNaN(quality) ? 0 : quality,
        };
      })
      .sort((a, b) => b.quality - a.quality);

    for (const { tag } of preferences) {
      const base = tag.split("-")[0];
      if (isLocale(base)) {
        return base;
      }
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocalePrefix) {
    return NextResponse.next();
  }

  const preferredLocale = resolvePreferredLocale(request);
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname =
    pathname === "/"
      ? `/${preferredLocale}`
      : `/${preferredLocale}${pathname}`;

  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    "/((?!_next|api|sitemap\\.xml|robots\\.txt|icon\\.svg|favicon\\.ico|.*\\..*).*)",
  ],
};

import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSiteUrl, SITE_BRAND } from "@/lib/site";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const activeLocale: Locale = isLocale(lang) ? lang : "en";
  const dictionary = await getDictionary(activeLocale);
  const siteUrl = getSiteUrl();

  return {
    metadataBase: siteUrl,
    title: {
      default: dictionary.meta.title,
      template: `%s | ${SITE_BRAND}`,
    },
    description: dictionary.meta.description,
    alternates: {
      canonical: `/${activeLocale}`,
      languages: {
        en: "/en",
        id: "/id",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_BRAND,
      locale: activeLocale === "id" ? "id_ID" : "en_US",
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      url: `/${activeLocale}`,
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.meta.title,
      description: dictionary.meta.description,
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <MotionProvider>
            <SmoothScroll />
            <a href="#main-content" className="skip-link">
              {dict.common.skipToContent}
            </a>
            <Suspense
              fallback={
                <header className="sticky top-0 z-40 h-16 w-full border-b border-transparent bg-background/80" />
              }
            >
              <SiteHeader
                lang={lang}
                labels={{
                  homeAriaLabel: dict.nav.homeAriaLabel,
                  primaryAriaLabel: dict.nav.primaryAriaLabel,
                  about: dict.nav.about,
                  projects: dict.nav.projects,
                  skills: dict.nav.skills,
                  contact: dict.nav.contact,
                  menu: dict.common.menu,
                  openMenu: dict.common.openMenu,
                  closeMenu: dict.common.closeMenu,
                  language: {
                    groupAriaLabel: dict.language.groupAriaLabel,
                    switchToEn: dict.language.switchToEn,
                    switchToId: dict.language.switchToId,
                  },
                  theme: dict.theme,
                }}
              />
            </Suspense>
            <main id="main-content" className="flex-1">
              {children}
            </main>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

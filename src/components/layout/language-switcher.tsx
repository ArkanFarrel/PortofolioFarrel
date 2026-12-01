"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  locales,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { persistLocalePreference } from "@/i18n/client";
import { cn } from "@/lib/utils";

export interface LanguageSwitcherLabels {
  groupAriaLabel: string;
  switchToEn: string;
  switchToId: string;
}

interface LanguageSwitcherProps {
  currentLocale: Locale;
  labels?: LanguageSwitcherLabels;
  className?: string;
}

const DEFAULT_LABELS: LanguageSwitcherLabels = {
  groupAriaLabel: "Language switcher",
  switchToEn: "Switch language to English",
  switchToId: "Switch language to Indonesian",
};

export function LanguageSwitcher({
  currentLocale,
  labels = DEFAULT_LABELS,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}`;
  const router = useRouter();

  const handleSwitch = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetLocale: Locale,
  ) => {
    if (
      targetLocale === currentLocale ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();

    persistLocalePreference(targetLocale);

    const search = window.location.search ?? "";
    const hash = window.location.hash ?? "";
    const nextPath = localizePath(pathname, targetLocale);

    router.push(`${nextPath}${search}${hash}`);
  };

  return (
    <div
      role="group"
      aria-label={labels.groupAriaLabel}
      className={cn(
        "inline-flex h-10 items-center rounded-md border border-border bg-surface p-0.5",
        className,
      )}
    >
      {locales.map((locale) => {
        const active = locale === currentLocale;
        const href = localizePath(pathname, locale);
        const ariaLabel =
          locale === "en" ? labels.switchToEn : labels.switchToId;

        return (
          <Link
            key={locale}
            href={href}
            hrefLang={locale}
            lang={locale}
            aria-label={ariaLabel}
            aria-current={active ? "page" : undefined}
            onClick={(event) => handleSwitch(event, locale)}
            className={cn(
              "inline-flex h-full min-w-[2.25rem] items-center justify-center rounded-sm px-2.5 text-meta transition-colors duration-150",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}

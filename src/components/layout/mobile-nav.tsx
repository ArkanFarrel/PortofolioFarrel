"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import type { Locale } from "@/i18n/config";
import {
  LanguageSwitcher,
  type LanguageSwitcherLabels,
} from "@/components/layout/language-switcher";
import {
  ThemeToggle,
  type ThemeToggleLabels,
} from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Meta } from "@/components/ui/meta";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface MobileNavProps {
  currentLocale: Locale;
  navItems: NavItem[];
  activeSection?: string | null;
  menuLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  primaryNavAriaLabel: string;
  languageLabels: LanguageSwitcherLabels;
  themeLabels: ThemeToggleLabels;
}

export function MobileNav({
  currentLocale,
  navItems,
  activeSection,
  menuLabel,
  openMenuLabel,
  closeMenuLabel,
  primaryNavAriaLabel,
  languageLabels,
  themeLabels,
}: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label={openMenuLabel}
          aria-expanded={open}
          className="md:hidden"
        >
          <Menu strokeWidth={1.5} aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent closeLabel={closeMenuLabel}>
        <SheetHeader>
          <Meta>{menuLabel}</Meta>
          <SheetTitle className="font-sans text-lg font-semibold tracking-[-0.02em]">
            FARREL.DEV
          </SheetTitle>
          <SheetDescription className="sr-only">
            {primaryNavAriaLabel}
          </SheetDescription>
        </SheetHeader>

        <Separator className="my-6" />

        <nav aria-label={primaryNavAriaLabel} className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-md px-2 py-3 text-title transition-colors duration-150",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <span
                    className="h-2 w-2 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8">
          <Separator className="mb-6" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <LanguageSwitcher
              currentLocale={currentLocale}
              labels={languageLabels}
            />
            <ThemeToggle labels={themeLabels} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

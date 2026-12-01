"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { useActiveSection } from "@/hooks/use-active-section";
import {
  LanguageSwitcher,
  type LanguageSwitcherLabels,
} from "@/components/layout/language-switcher";
import { MobileNav, type NavItem } from "@/components/layout/mobile-nav";
import {
  ThemeToggle,
  type ThemeToggleLabels,
} from "@/components/layout/theme-toggle";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export interface SiteHeaderLabels {
  homeAriaLabel: string;
  primaryAriaLabel: string;
  about: string;
  projects: string;
  skills: string;
  contact: string;
  menu: string;
  openMenu: string;
  closeMenu: string;
  language: LanguageSwitcherLabels;
  theme: ThemeToggleLabels;
}

interface SiteHeaderProps {
  lang: Locale;
  labels: SiteHeaderLabels;
  activeSection?: string | null;
}

const SECTION_IDS = ["about", "projects", "skills", "contact"] as const;

export function SiteHeader({ lang, labels, activeSection }: SiteHeaderProps) {
  const pathname = usePathname() || `/${lang}`;
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  const [scrolled, setScrolled] = React.useState(false);
  const observedSection = useActiveSection(SECTION_IDS, isHome);
  const currentActiveSection = activeSection ?? observedSection;

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems: NavItem[] = [
    {
      id: "about",
      label: labels.about,
      href: isHome ? "#about" : `/${lang}#about`,
    },
    {
      id: "projects",
      label: labels.projects,
      href: isHome ? "#projects" : `/${lang}#projects`,
    },
    {
      id: "skills",
      label: labels.skills,
      href: isHome ? "#skills" : `/${lang}#skills`,
    },
    {
      id: "contact",
      label: labels.contact,
      href: isHome ? "#contact" : `/${lang}#contact`,
    },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-border bg-background/92 backdrop-blur-sm"
          : "border-b border-transparent bg-background/80",
      )}
    >
      <Container className="flex h-16 items-center justify-end gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <nav
          aria-label={labels.primaryAriaLabel}
          className="hidden items-center gap-7 md:col-start-2 md:flex md:justify-self-center"
        >
          {navItems.map((item) => {
            const isActive = isHome && currentActiveSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative py-1 text-meta transition-colors duration-150",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-brand transition-transform duration-200",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 md:col-start-3 md:justify-self-end">
          <div className="hidden items-center gap-2 md:flex">
            <LanguageSwitcher
              currentLocale={lang}
              labels={labels.language}
            />
            <ThemeToggle labels={labels.theme} compact />
          </div>

          <MobileNav
            currentLocale={lang}
            navItems={navItems}
            activeSection={isHome ? currentActiveSection : null}
            menuLabel={labels.menu}
            openMenuLabel={labels.openMenu}
            closeMenuLabel={labels.closeMenu}
            primaryNavAriaLabel={labels.primaryAriaLabel}
            languageLabels={labels.language}
            themeLabels={labels.theme}
          />
        </div>
      </Container>
    </header>
  );
}

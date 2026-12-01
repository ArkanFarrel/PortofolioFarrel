"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Meta } from "@/components/ui/meta";

interface NotFoundViewProps {
  copy: Record<Locale, Dictionary["notFound"]>;
}

export function NotFoundView({ copy }: NotFoundViewProps) {
  const pathname = usePathname() || "/en";
  const activeLocale: Locale =
    pathname === "/id" || pathname.startsWith("/id/") ? "id" : "en";
  const text = copy[activeLocale];

  return (
    <Container className="py-section">
      <div className="max-w-2xl space-y-6">
        <Meta as="p">{text.code}</Meta>
        <h1 className="text-headline text-foreground">{text.heading}</h1>
        <p className="prose-editorial text-body text-muted-foreground">
          {text.description}
        </p>
        <div className="flex flex-wrap gap-3 pt-4">
          <Button asChild variant="primary">
            <Link href={`/${activeLocale}`}>
              <ArrowLeft strokeWidth={1.5} aria-hidden="true" />
              <span>{text.homeCta}</span>
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={`/${activeLocale}#projects`}>{text.projectsCta}</Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}

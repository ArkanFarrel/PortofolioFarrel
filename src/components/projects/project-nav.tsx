import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Project } from "@/types/content";

interface ProjectNavProps {
  previous: Project;
  next: Project;
  lang: Locale;
  dict: Dictionary;
}

export function ProjectNav({ previous, next, lang, dict }: ProjectNavProps) {
  return (
    <nav
      aria-label={dict.projects.allProjects}
      className="border-t border-border py-12 md:py-16"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href={`/${lang}/projects/${previous.slug}`}
          className="group/nav flex flex-col gap-2 rounded-sm border border-border bg-surface p-6 transition-colors duration-150 hover:border-foreground/45"
        >
          <span className="inline-flex items-center gap-2 text-meta text-muted-foreground">
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-150 group-hover/nav:-translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{dict.projects.previousProject}</span>
          </span>
          <span className="text-title text-foreground">{previous.name}</span>
        </Link>

        <Link
          href={`/${lang}/projects/${next.slug}`}
          className="group/nav flex flex-col items-start gap-2 rounded-sm border border-border bg-surface p-6 text-left transition-colors duration-150 hover:border-foreground/45 md:items-end md:text-right"
        >
          <span className="inline-flex items-center gap-2 text-meta text-muted-foreground">
            <span>{dict.projects.nextProject}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover/nav:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>
          <span className="text-title text-foreground">{next.name}</span>
        </Link>
      </div>

      <div className="mt-8 text-center">
        <Link
          href={`/${lang}#projects`}
          className="text-meta text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground"
        >
          {dict.projects.allProjects}
        </Link>
      </div>
    </nav>
  );
}

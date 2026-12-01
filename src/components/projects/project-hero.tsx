import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Project } from "@/types/content";
import { Reveal } from "@/components/animations/reveal";
import { StaggerText } from "@/components/animations/stagger-text";
import { ProjectVisual } from "@/components/projects/project-visual";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";

interface ProjectHeroProps {
  project: Project;
  lang: Locale;
  dict: Dictionary;
}

export function ProjectHero({ project, lang, dict }: ProjectHeroProps) {
  const roleLabel = project.role ? project.role[lang] : dict.common.contentPending;
  const yearLabel = project.year ?? dict.common.contentPending;

  return (
    <header className="pb-12 pt-8 md:pb-16 md:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <Link
          href={`/${lang}#projects`}
          className="inline-flex items-center gap-2 text-meta text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>{dict.projects.allProjects}</span>
        </Link>

        {project.placeholder ? (
          <Meta className="text-brand-strong">{dict.common.contentPending}</Meta>
        ) : null}
      </div>

      <div className="pt-8 md:pt-12">
        <StaggerText
          text={project.name}
          as="h1"
          className="text-headline text-foreground"
        />

        <EditorialGrid className="mt-8 items-end">
          <div className="col-span-4 space-y-6 md:col-span-5 lg:col-span-7">
            <p className="prose-editorial text-body text-muted-foreground">
              {project.summary[lang]}
            </p>
            <dl className="flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-5">
              <div>
                <Meta as="dt">{dict.projects.roleLabel}</Meta>
                <dd className="mt-1 text-body text-foreground">{roleLabel}</dd>
              </div>
              <div>
                <Meta as="dt">{dict.projects.yearLabel}</Meta>
                <dd className="mt-1 text-body text-foreground">{yearLabel}</dd>
              </div>
            </dl>
          </div>

          {project.links.github || project.links.demo ? (
            <div className="col-span-4 flex flex-wrap gap-3 md:col-span-3 lg:col-span-4 lg:col-start-9 lg:justify-end">
              {project.links.github ? (
                <Button asChild variant="outline">
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>{dict.projects.githubCta}</span>
                    <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
              {project.links.demo ? (
                <Button asChild variant="primary">
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{dict.projects.demoCta}</span>
                    <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
            </div>
          ) : null}
        </EditorialGrid>
      </div>

      <Reveal delay={0.12} className="mt-10 md:mt-14">
        {project.cover ? (
          <div className="overflow-hidden rounded-sm border border-border bg-surface">
            <Image
              src={project.cover.src}
              alt={project.cover.alt[lang]}
              width={project.cover.width}
              height={project.cover.height}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        ) : (
          <ProjectVisual
            slug={project.slug}
            title={project.name}
            label={project.placeholder ? dict.common.contentPending : undefined}
            variant="hero"
          />
        )}
      </Reveal>
    </header>
  );
}

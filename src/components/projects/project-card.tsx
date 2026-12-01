import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Project } from "@/types/content";
import { ProjectVisual } from "@/components/projects/project-visual";
import { TechLabel } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";

interface ProjectCardProps {
  project: Project;
  lang: Locale;
  dict: Dictionary;
  href?: string;
}

export function ProjectCard({ project, lang, dict, href }: ProjectCardProps) {
  const roleLabel = project.role ? project.role[lang] : dict.common.contentPending;
  const yearLabel = project.year ?? dict.common.contentPending;

  const media = project.cover ? (
    <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border bg-surface">
      <Image
        src={project.cover.src}
        alt={project.cover.alt[lang]}
        width={project.cover.width}
        height={project.cover.height}
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/project:scale-[1.02] motion-reduce:group-hover/project:scale-100"
      />
    </div>
  ) : (
    <ProjectVisual
      slug={project.slug}
      title={project.name}
      label={project.placeholder ? dict.common.contentPending : undefined}
    />
  );

  return (
    <article className="group/project border-t border-border py-10 transition-colors duration-200 hover:border-foreground/35 md:py-14">
      <EditorialGrid className="items-center">
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          {href ? (
            <Link
              href={href}
              aria-label={`${dict.common.viewDetails}: ${project.name}`}
              className="block rounded-sm focus-visible:outline-2"
            >
              {media}
            </Link>
          ) : (
            media
          )}
        </div>

        <div className="col-span-4 flex flex-col gap-5 md:col-span-8 lg:col-span-5 lg:col-start-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Meta>{roleLabel}</Meta>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <Meta>{yearLabel}</Meta>
          </div>

          <h3 className="text-title text-foreground">
            {href ? (
              <Link
                href={href}
                className="transition-colors duration-150 hover:text-muted-foreground"
              >
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </h3>

          <p className="prose-editorial text-body text-muted-foreground">
            {project.summary[lang]}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <TechLabel key={tech} variant="outline">
                {tech}
              </TechLabel>
            ))}
          </div>

          <div className="pt-2">
            {href ? (
              <Button asChild variant="outline" size="sm">
                <Link href={href}>
                  <span>{dict.common.viewDetails}</span>
                  <ArrowUpRight
                    className="transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            ) : (
              <Meta as="p">{dict.projects.caseStudyPending}</Meta>
            )}
          </div>
        </div>
      </EditorialGrid>
    </article>
  );
}

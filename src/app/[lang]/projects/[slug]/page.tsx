import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { profile } from "@/data/profile";
import { getSiteUrl, SITE_BRAND } from "@/lib/site";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectNav } from "@/components/projects/project-nav";
import { ProjectSection } from "@/components/projects/project-section";
import { ScreenshotGallery } from "@/components/projects/screenshot-gallery";
import { TechLabel } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Meta } from "@/components/ui/meta";
import { Placeholder } from "@/components/ui/placeholder";

export const dynamicParams = false;

export async function generateStaticParams() {
  return locales.flatMap((lang) =>
    projects.map((project) => ({
      lang,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const activeLocale: Locale = isLocale(lang) ? lang : "en";
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Not Found",
    };
  }

  return {
    title: project.name,
    description: project.summary[activeLocale],
    alternates: {
      canonical: `/${activeLocale}/projects/${project.slug}`,
      languages: {
        en: `/en/projects/${project.slug}`,
        id: `/id/projects/${project.slug}`,
        "x-default": `/en/projects/${project.slug}`,
      },
    },
    openGraph: {
      type: "article",
      siteName: SITE_BRAND,
      locale: activeLocale === "id" ? "id_ID" : "en_US",
      title: `${project.name} | ${SITE_BRAND}`,
      description: project.summary[activeLocale],
      url: `/${activeLocale}/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${SITE_BRAND}`,
      description: project.summary[activeLocale],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const dict = await getDictionary(lang);
  const adjacent = getAdjacentProjects(slug);
  const siteUrl = getSiteUrl().origin;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.summary[lang],
    url: `${siteUrl}/${lang}/projects/${project.slug}`,
    inLanguage: lang,
    programmingLanguage: project.stack,
    author: {
      "@type": "Person",
      name: profile.name,
    },
    ...(project.links.github ? { codeRepository: project.links.github } : {}),
  };

  const features = project.features[lang];
  const processSteps = project.process[lang];
  const challenges = project.challenges[lang];
  const lessons = project.lessons[lang];
  const objectives = project.objectives[lang];

  return (
    <Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article id="top">
        <ProjectHero project={project} lang={lang} dict={dict} />

        <ProjectSection id="overview" label={dict.projects.overviewLabel}>
          {project.placeholder ? (
            <Placeholder
              label={dict.common.contentPending}
              title={project.name}
              description={project.overview[lang]}
            />
          ) : (
            <p className="prose-editorial text-body text-foreground">
              {project.overview[lang]}
            </p>
          )}
        </ProjectSection>

        <ProjectSection id="objectives" label={dict.projects.objectivesLabel}>
          {objectives.length > 0 ? (
            <ul className="space-y-3 prose-editorial">
              {objectives.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-body text-muted-foreground"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-strong"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Placeholder
              label={dict.common.contentPending}
              description={dict.projects.detailsPendingDescription}
            />
          )}
        </ProjectSection>

        <ProjectSection id="problem-solution" label={`${dict.projects.problemLabel} / ${dict.projects.solutionLabel}`}>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <Meta as="h3" muted={false}>
                {dict.projects.problemLabel}
              </Meta>
              {project.placeholder ? (
                <Placeholder
                  label={dict.common.contentPending}
                  description={project.problem[lang]}
                />
              ) : (
                <p className="text-body text-muted-foreground">
                  {project.problem[lang]}
                </p>
              )}
            </div>
            <div className="space-y-3">
              <Meta as="h3" muted={false}>
                {dict.projects.solutionLabel}
              </Meta>
              {project.placeholder ? (
                <Placeholder
                  label={dict.common.contentPending}
                  description={project.solution[lang]}
                />
              ) : (
                <p className="text-body text-muted-foreground">
                  {project.solution[lang]}
                </p>
              )}
            </div>
          </div>
        </ProjectSection>

        <ProjectSection id="architecture" label={dict.projects.architectureLabel}>
          {project.architecture ? (
            <ArchitectureDiagram
              title={`${project.name} ${dict.projects.architectureLabel}`}
              summary={project.architecture.summary[lang]}
              nodes={project.architecture.nodes}
              edges={project.architecture.edges}
              placeholderLabel={
                project.placeholder ? dict.common.contentPending : undefined
              }
            />
          ) : (
            <Placeholder
              label={dict.common.contentPending}
              description={dict.projects.detailsPendingDescription}
            />
          )}
        </ProjectSection>

        <ProjectSection id="features" label={dict.projects.featuresLabel}>
          {features.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="space-y-2 border-t border-border pt-4"
                >
                  <h3 className="font-sans text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-body text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <Placeholder
              label={dict.common.contentPending}
              title={dict.projects.featuresLabel}
              description={dict.projects.detailsPendingDescription}
            />
          )}
        </ProjectSection>

        <ProjectSection id="stack" label={dict.projects.stackLabel}>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <TechLabel key={tech} variant="surface">
                {tech}
              </TechLabel>
            ))}
          </div>
        </ProjectSection>

        <ProjectSection id="process" label={dict.projects.processLabel}>
          {processSteps.length > 0 ? (
            <ol className="space-y-6 prose-editorial">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="border-t border-border pt-4"
                >
                  <Meta as="p">
                    {String(index + 1).padStart(2, "0")}
                  </Meta>
                  <h3 className="mt-1 font-sans text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <Placeholder
              label={dict.common.contentPending}
              title={dict.projects.processLabel}
              description={dict.projects.detailsPendingDescription}
            />
          )}
        </ProjectSection>

        <ProjectSection id="screenshots" label={dict.projects.screenshotsLabel}>
          <ScreenshotGallery
            screenshots={project.screenshots}
            lang={lang}
            dict={dict}
          />
        </ProjectSection>

        <ProjectSection id="challenges" label={dict.projects.challengesLabel}>
          {challenges.length > 0 ? (
            <div className="space-y-6">
              {challenges.map((entry) => (
                <div
                  key={entry.challenge}
                  className="grid gap-6 border-t border-border pt-5 md:grid-cols-2"
                >
                  <div className="space-y-1.5">
                    <Meta as="h3">{dict.projects.challengeItemLabel}</Meta>
                    <p className="text-body text-foreground">
                      {entry.challenge}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <Meta as="h3">{dict.projects.solutionItemLabel}</Meta>
                    <p className="text-body text-muted-foreground">
                      {entry.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Placeholder
              label={dict.common.contentPending}
              title={dict.projects.challengesLabel}
              description={dict.projects.detailsPendingDescription}
            />
          )}
        </ProjectSection>

        <ProjectSection id="lessons" label={dict.projects.lessonsLabel}>
          {lessons.length > 0 ? (
            <ul className="space-y-3 prose-editorial">
              {lessons.map((lesson) => (
                <li
                  key={lesson}
                  className="flex gap-3 text-body text-muted-foreground"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-strong"
                    aria-hidden="true"
                  />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Placeholder
              label={dict.common.contentPending}
              title={dict.projects.lessonsLabel}
              description={dict.projects.detailsPendingDescription}
            />
          )}
        </ProjectSection>

        <ProjectSection id="links" label={dict.projects.linksLabel}>
          {project.links.github || project.links.demo ? (
            <div className="flex flex-wrap gap-3">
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
          ) : (
            <Placeholder
              label={dict.common.contentPending}
              title={dict.projects.linksLabel}
              description={dict.projects.linksPendingDescription}
            />
          )}
        </ProjectSection>
      </article>

      {adjacent ? (
        <ProjectNav
          previous={adjacent.previous}
          next={adjacent.next}
          lang={lang}
          dict={dict}
        />
      ) : null}
    </Container>
  );
}

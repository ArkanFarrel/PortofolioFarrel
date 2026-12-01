import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { getFeaturedProjects } from "@/data/projects";
import { Reveal } from "@/components/animations/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";
import { Section } from "@/components/ui/section";

interface SelectedWorksProps {
  lang: Locale;
  dict: Dictionary;
  enableCaseStudyLinks?: boolean;
}

export function SelectedWorks({
  lang,
  dict,
  enableCaseStudyLinks = true,
}: SelectedWorksProps) {
  const featured = getFeaturedProjects();

  return (
    <Section id="projects" aria-labelledby="projects-heading">
      <Container>
        <Reveal>
          <EditorialGrid className="pb-12">
            <div className="col-span-4 lg:col-span-3">
              <Meta as="p">{dict.projects.sectionLabel}</Meta>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
              <h2 id="projects-heading" className="text-headline text-foreground">
                {dict.projects.heading}
              </h2>
            </div>
          </EditorialGrid>
        </Reveal>

        <div>
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <ProjectCard
                project={project}
                lang={lang}
                dict={dict}
                href={
                  enableCaseStudyLinks
                    ? `/${lang}/projects/${project.slug}`
                    : undefined
                }
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

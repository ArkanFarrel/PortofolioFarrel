import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { aboutContent, profile } from "@/data/profile";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";
import { Section } from "@/components/ui/section";

interface AboutProps {
  lang: Locale;
  dict: Dictionary;
}

export function About({ lang, dict }: AboutProps) {
  const pillars = [
    {
      label: dict.about.philosophyLabel,
      body: aboutContent.philosophy[lang],
    },
    {
      label: dict.about.focusLabel,
      body: aboutContent.technicalFocus[lang],
    },
    {
      label: dict.about.directionLabel,
      body: aboutContent.careerDirection[lang],
    },
  ];

  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container>
        <Reveal>
          <EditorialGrid>
            <div className="col-span-4 space-y-3 lg:col-span-3">
              <Meta as="p">{dict.about.sectionLabel}</Meta>
              {aboutContent.placeholder ? (
                <Meta as="p" className="text-brand-strong">
                  {dict.common.contentPending}
                </Meta>
              ) : null}
            </div>

            <div className="col-span-4 space-y-10 md:col-span-8 lg:col-span-8 lg:col-start-5">
              <div className="space-y-6">
                <h2 id="about-heading" className="text-headline text-foreground">
                  {dict.about.heading}
                </h2>
                <div className="space-y-4">
                  {aboutContent.paragraphs[lang].map((paragraph, index) => (
                    <p
                      key={index}
                      className="prose-editorial text-body text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                  <p className="prose-editorial pt-2 font-sans text-body font-semibold text-foreground">
                    {aboutContent.closingNote[lang]}
                  </p>
                </div>
              </div>

              <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-3">
                {pillars.map((pillar) => (
                  <div key={pillar.label} className="space-y-3">
                    <Meta as="h3" muted={false}>
                      {pillar.label}
                    </Meta>
                    <p className="text-body text-muted-foreground">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>

              {profile.links.resume ? (
                <div className="pt-2">
                  <Button asChild variant="outline">
                    <a
                      href={profile.links.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{dict.about.resumeCta}</span>
                      <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              ) : null}
            </div>
          </EditorialGrid>
        </Reveal>
      </Container>
    </Section>
  );
}

import { ArrowDownRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { heroCoreStack, profile } from "@/data/profile";
import { Reveal } from "@/components/animations/reveal";
import { StaggerText } from "@/components/animations/stagger-text";
import { TechLabel } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EditorialGrid } from "@/components/ui/editorial-grid";

interface HeroProps {
  dict: Dictionary;
}

export function Hero({ dict }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100svh-4rem)] items-center py-20 md:py-28"
    >
      <Container>
        <div>
          <StaggerText
            text={profile.headline}
            as="h1"
            delay={0.05}
            stagger={0.06}
            className="text-display text-foreground"
          />
          <span id="hero-heading" className="sr-only">
            {profile.headline}
          </span>
        </div>

        <Reveal delay={0.14} offsetY={14}>
          <EditorialGrid className="mt-12 items-end md:mt-16">
            <div className="col-span-4 space-y-7 md:col-span-5 lg:col-span-6">
              <p className="prose-editorial text-lg leading-relaxed text-muted-foreground md:text-xl">
                {dict.hero.supportingDescription}
              </p>
              <div className="flex flex-wrap gap-2.5" aria-label={dict.hero.stackLabel}>
                {heroCoreStack.map((tech) => (
                  <TechLabel key={tech} variant="outline" className="px-3 py-2">
                    {tech}
                  </TechLabel>
                ))}
              </div>
            </div>

            <div className="col-span-4 flex flex-wrap gap-3.5 md:col-span-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
              <Button asChild variant="primary" size="lg" className="h-12 px-7 text-base">
                <a href="#projects">
                  <span>{dict.hero.selectedWorkCta}</span>
                  <ArrowDownRight
                    className="transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-7 text-base">
                <a href="#contact">{dict.hero.contactCta}</a>
              </Button>
            </div>
          </EditorialGrid>
        </Reveal>
      </Container>
    </section>
  );
}

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/animations/reveal";
import { TechLabel } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";
import { Section } from "@/components/ui/section";

interface SkillsProps {
  lang: Locale;
  dict: Dictionary;
}

export function Skills({ lang, dict }: SkillsProps) {
  return (
    <Section id="skills" aria-labelledby="skills-heading">
      <Container>
        <Reveal>
          <EditorialGrid className="pb-12">
            <div className="col-span-4 lg:col-span-3">
              <Meta as="p">{dict.skills.sectionLabel}</Meta>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
              <h2 id="skills-heading" className="text-headline text-foreground">
                {dict.skills.heading}
              </h2>
            </div>
          </EditorialGrid>
        </Reveal>

        <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.id}
              delay={index * 0.04}
              className="flex flex-col justify-between gap-6 bg-background p-7 md:p-8"
            >
              <div className="space-y-3">
                <Meta as="h3" muted={false}>
                  {category.label[lang]}
                </Meta>
                <p className="text-body text-muted-foreground">
                  {category.description[lang]}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <TechLabel key={item.id} variant="surface">
                    {item.name}
                  </TechLabel>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

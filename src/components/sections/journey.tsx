import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { JourneyEntry, JourneyKind } from "@/types/content";
import { getJourneyByKind } from "@/data/experience";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";
import { Placeholder } from "@/components/ui/placeholder";
import { Section } from "@/components/ui/section";

interface JourneyProps {
  lang: Locale;
  dict: Dictionary;
}

interface JourneyGroup {
  kind: JourneyKind;
  label: string;
  entries: JourneyEntry[];
}

export function Journey({ lang, dict }: JourneyProps) {
  const allGroups: JourneyGroup[] = [
    {
      kind: "education",
      label: dict.journey.educationLabel,
      entries: getJourneyByKind("education"),
    },
    {
      kind: "experience",
      label: dict.journey.experienceLabel,
      entries: getJourneyByKind("experience"),
    },
    {
      kind: "milestone",
      label: dict.journey.milestonesLabel,
      entries: getJourneyByKind("milestone"),
    },
    {
      kind: "certification",
      label: dict.journey.certificationsLabel,
      entries: getJourneyByKind("certification"),
    },
    {
      kind: "achievement",
      label: dict.journey.achievementsLabel,
      entries: getJourneyByKind("achievement"),
    },
  ];
  const groups = allGroups.filter((group) => group.entries.length > 0);

  return (
    <Section id="journey" aria-label={dict.journey.sectionLabel}>
      <Container>
        <div className="space-y-12">
          {groups.map((group, index) => (
            <Reveal key={group.kind}>
              <EditorialGrid
                className={index > 0 ? "border-t border-border pt-8" : undefined}
              >
                <div className="col-span-4 lg:col-span-3">
                  <Meta as="h2" muted={false}>
                    {group.label}
                  </Meta>
                </div>

                <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-8 lg:col-start-5">
                  {group.entries.map((entry) =>
                    entry.placeholder ? (
                      <Placeholder
                        key={entry.id}
                        label={dict.common.contentPending}
                        title={entry.title[lang]}
                        description={entry.description[lang]}
                      />
                    ) : (
                      <div
                        key={entry.id}
                        className="border-b border-border pb-6 last:border-b-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-title text-foreground">
                            {entry.url ? (
                              <a
                                href={entry.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-muted-foreground"
                              >
                                <span>{entry.title[lang]}</span>
                                <ArrowUpRight
                                  className="h-4 w-4"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </a>
                            ) : (
                              entry.title[lang]
                            )}
                          </h3>
                          {entry.period ? <Meta>{entry.period}</Meta> : null}
                        </div>

                        {entry.organization ? (
                          <Meta as="p" className="mt-1">
                            {entry.organization}
                          </Meta>
                        ) : null}

                        <p className="mt-3 prose-editorial text-body text-muted-foreground">
                          {entry.description[lang]}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </EditorialGrid>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

import { ArrowUpRight, Mail } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/animations/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/container";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";
import { Placeholder } from "@/components/ui/placeholder";
import { Section } from "@/components/ui/section";

interface ContactProps {
  dict: Dictionary;
  formSlot?: React.ReactNode;
}

export function Contact({ dict, formSlot }: ContactProps) {
  const hasDirectLinks = Boolean(
    profile.links.email || profile.links.github || profile.links.linkedin,
  );

  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <Container>
        <Reveal>
          <EditorialGrid>
            <div className="col-span-4 space-y-6 lg:col-span-5">
              <Meta as="p">{dict.contact.sectionLabel}</Meta>
              <h2 id="contact-heading" className="text-headline text-foreground">
                {dict.contact.heading}
              </h2>
              <p className="prose-editorial text-body text-muted-foreground">
                {dict.contact.closingStatement}
              </p>

              <div className="pt-4">
                <Meta as="h3" muted={false}>
                  {dict.contact.directLinksLabel}
                </Meta>

                {hasDirectLinks ? (
                  <ul className="mt-4 divide-y divide-border border-y border-border">
                    {profile.links.email ? (
                      <li>
                        <a
                          href={`mailto:${profile.links.email}`}
                          className="group/link flex items-center justify-between py-4 text-foreground transition-colors duration-150 hover:text-muted-foreground"
                        >
                          <span className="inline-flex items-center gap-3">
                            <Mail
                              className="h-4 w-4 text-muted-foreground"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span>{profile.links.email}</span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ) : null}

                    {profile.links.github ? (
                      <li>
                        <a
                          href={profile.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link flex items-center justify-between py-4 text-foreground transition-colors duration-150 hover:text-muted-foreground"
                        >
                          <span className="inline-flex items-center gap-3">
                            <GitHubIcon className="h-4 w-4 text-muted-foreground" />
                            <span>{dict.contact.githubLabel}</span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ) : null}

                    {profile.links.linkedin ? (
                      <li>
                        <a
                          href={profile.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link flex items-center justify-between py-4 text-foreground transition-colors duration-150 hover:text-muted-foreground"
                        >
                          <span className="inline-flex items-center gap-3">
                            <LinkedInIcon className="h-4 w-4 text-muted-foreground" />
                            <span>{dict.contact.linkedinLabel}</span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ) : null}
                  </ul>
                ) : (
                  <Placeholder
                    className="mt-4"
                    label={dict.common.contentPending}
                    title={dict.contact.channelsPendingTitle}
                    description={dict.contact.channelsPendingDescription}
                  />
                )}
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              {formSlot ?? (
                <Placeholder
                  label={dict.common.contentPending}
                  title={dict.contact.formPendingTitle}
                  description={dict.contact.formPendingDescription}
                />
              )}
            </div>
          </EditorialGrid>
        </Reveal>
      </Container>
    </Section>
  );
}

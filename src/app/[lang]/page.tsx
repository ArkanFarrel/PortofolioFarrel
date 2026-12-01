import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { SelectedWorks } from "@/components/sections/selected-works";
import { Skills } from "@/components/sections/skills";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);
  const siteUrl = getSiteUrl().origin;

  const sameAs = [profile.links.github, profile.links.linkedin].filter(
    (value): value is string => Boolean(value),
  );

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.brand,
    jobTitle: profile.role[lang],
    description: dict.hero.supportingDescription,
    url: `${siteUrl}/${lang}`,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero dict={dict} />
      <About lang={lang} dict={dict} />
      <SelectedWorks lang={lang} dict={dict} />
      <Skills lang={lang} dict={dict} />
      <Journey lang={lang} dict={dict} />
      <Contact
        dict={dict}
        formSlot={<ContactForm lang={lang} labels={dict.contact.form} />}
      />
    </>
  );
}

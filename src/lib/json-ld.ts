import {
  HERO_IMAGE_URL,
  PERSON_NAME,
  PERSON_NAME_UK,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath, type Locale } from "@/i18n/config";

export function createJsonLd(locale: Locale) {
  const dictionary = getDictionary(locale);
  const pageUrl = `${SITE_URL}${localePath(locale) === "/" ? "/" : "/en"}`;
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON_NAME,
        alternateName: PERSON_NAME_UK,
        jobTitle: "UI/UX Designer",
        description: dictionary.meta.description,
        url: SITE_URL,
        image: HERO_IMAGE_URL,
        sameAs: SOCIAL_LINKS.map((link) => link.href),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: dictionary.meta.title,
        description: dictionary.meta.description,
        inLanguage: locale === "en" ? "en" : "uk",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        name: dictionary.meta.title,
        description: dictionary.meta.description,
        inLanguage: locale === "en" ? "en" : "uk",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
    ],
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

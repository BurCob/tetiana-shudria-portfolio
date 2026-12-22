import type { Metadata } from "next";
import {
  GOOGLE_SITE_VERIFICATION,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
} from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { ogLocale, type Locale } from "@/i18n/config";

export function createMetadata(locale: Locale): Metadata {
  const dictionary = getDictionary(locale);
  const languages = {
    uk: `${SITE_URL}/`,
    en: `${SITE_URL}/en`,
    "x-default": `${SITE_URL}/`,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dictionary.meta.title,
      template: `%s | Tetiana Shudria`,
    },
    description: dictionary.meta.description,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icons/favicon.svg", type: "image/svg+xml" },
      ],
    },
    alternates: {
      canonical: locale === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`,
      languages,
    },
    openGraph: {
      type: "website",
      locale: ogLocale(locale),
      alternateLocale: locale === "uk" ? ["en_US"] : ["uk_UA"],
      url: locale === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`,
      title: dictionary.meta.title,
      description: dictionary.meta.ogDescription,
      siteName: SITE_NAME,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: dictionary.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.meta.title,
      description: dictionary.meta.ogDescription,
      images: [OG_IMAGE_PATH],
    },
    robots: {
      index: true,
      follow: true,
    },
    verification: {
      google: GOOGLE_SITE_VERIFICATION,
    },
  };
}

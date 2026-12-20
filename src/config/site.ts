export const SITE_URL = "https://tetiana-shudria-portfolio.burcob.online";

export const SITE_NAME = "Tetiana Shudria Portfolio";

export const PERSON_NAME = "Tetiana Shudria";

export const PERSON_NAME_UK = "Тетяна Шудрія";

export const GOOGLE_SITE_VERIFICATION =
  "J84X6ezOA1kFJcJ3AwBq5vjTyHLvPcf9Pc4g_u95bKw";

export const SITEMAP_LASTMOD = "2026-12-20";

export const OG_IMAGE_PATH = "/og.png";

export const HERO_IMAGE_URL =
  "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto,q_auto/hero_sk5jbk.png";

export const NAV_HREFS = [
  { id: "projects", href: "#projects" },
  { id: "services", href: "#services" },
  { id: "about", href: "#about" },
  { id: "contacts", href: "#contacts" },
] as const;

export type NavId = (typeof NAV_HREFS)[number]["id"];

export const SOCIAL_LINKS = [
  {
    id: "telegram",
    label: "Telegram",
    href: "https://t.me/TetyanaShudrya",
    icon: "/icons/contacts/telegram.svg",
  },
  {
    id: "behance",
    label: "Behance",
    href: "https://www.behance.net/sudratetana",
    icon: "/icons/contacts/behance.svg",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shudriatetiana?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: "/icons/contacts/linkedin.svg",
  },
] as const;

export const FOOTER_LINKS = [
  {
    id: "behance",
    label: "Behance",
    href: "https://www.behance.net/sudratetana",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shudriatetiana?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "https://t.me/TetyanaShudrya",
  },
  {
    id: "cv",
    label: "CV",
    href: "https://drive.google.com/file/d/1DeG_dGf9cE2VC6kzQdsX6a9UTClFZ0Sh/view?usp=drivesdk",
  },
] as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PROJECT_VALUES = [
  "website",
  "web-interface",
  "mobile-app",
  "other",
] as const;

export type ProjectValue = (typeof PROJECT_VALUES)[number];

export function isProjectValue(value: string): value is ProjectValue {
  return (PROJECT_VALUES as readonly string[]).includes(value);
}

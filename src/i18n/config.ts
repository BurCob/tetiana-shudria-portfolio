export const LOCALES = ["uk", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "uk";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function localePath(locale: Locale): string {
  return locale === "en" ? "/en" : "/";
}

export function htmlLang(locale: Locale): "uk" | "en" {
  return locale;
}

export function ogLocale(locale: Locale): "uk_UA" | "en_US" {
  return locale === "en" ? "en_US" : "uk_UA";
}

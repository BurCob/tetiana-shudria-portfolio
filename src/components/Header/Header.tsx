"use client";

import { useEffect, useState } from "react";
import ArrowIcon from "@/components/ArrowIcon/ArrowIcon";
import Container from "@/components/Container/Container";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import { NAV_HREFS } from "@/config/site";
import { localePath, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import css from "./Header.module.css";

export default function Header() {
  const { locale, dictionary } = useLocale();
  const copy = dictionary.header;
  const [menuOpen, setMenuOpen] = useState(false);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const localeHref = (nextLocale: Locale) => `${localePath(nextLocale)}${hash}`;

  const closeMenu = () => setMenuOpen(false);
  const homeHref = localePath(locale);

  return (
    <header className={css.header}>
      <Container
        className={`${css.bar} ${menuOpen ? css.barMenuOpen : ""}`}
      >
        <a href={homeHref} className={css.logo} aria-label={copy.home}>
          <span className={css.logoIcon} aria-hidden="true" />
        </a>

        <nav className={css.nav}>
          {NAV_HREFS.map((item) => (
            <a key={item.href} href={item.href} className={css.navLink}>
              {copy.nav[item.id]}
            </a>
          ))}
        </nav>

        <div className={css.actions}>
          <div className={css.language}>
            <a
              href={localeHref("uk")}
              className={locale === "uk" ? css.activeLanguage : ""}
              aria-current={locale === "uk" ? "true" : undefined}
            >
              UA
            </a>
            <span className={css.languageDivider}>/</span>
            <a
              href={localeHref("en")}
              className={locale === "en" ? css.activeLanguage : ""}
              aria-current={locale === "en" ? "true" : undefined}
            >
              ENG
            </a>
          </div>

          <a href="#contacts" className={css.briefButton}>
            {copy.brief}
          </a>
        </div>

        <button
          type="button"
          className={css.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              width="28"
              height="28"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.5 1.5L23.5 21.5M1.5 21.5L23.5 1.5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
            </svg>
          ) : (
            <svg
              width="28"
              height="28"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 9H35.9333M5 20.25H35.9333M5 31.7H35.9333"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </Container>

      {menuOpen && (
        <div className={css.mobileMenu}>
          <nav className={css.mobileNav}>
            {NAV_HREFS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={css.mobileNavLink}
                onClick={closeMenu}
              >
                {copy.nav[item.id]}
              </a>
            ))}
          </nav>

          <div className={css.mobileButtons}>
            <a href="#contacts" className={css.mobileButton} onClick={closeMenu}>
              <span>{copy.brief}</span>
              <ArrowIcon size={17} />
            </a>

            <a
              href="#contacts"
              className={`${css.mobileButton} ${css.mobileButtonSecondary}`}
              onClick={closeMenu}
            >
              <span>{copy.discuss}</span>
              <ArrowIcon size={17} />
            </a>
          </div>

          <div className={css.languageMobile}>
            <a
              href={localeHref("uk")}
              className={locale === "uk" ? css.activeLanguage : ""}
              aria-current={locale === "uk" ? "true" : undefined}
            >
              UA
            </a>
            <span className={css.languageDivider}>/</span>
            <a
              href={localeHref("en")}
              className={locale === "en" ? css.activeLanguage : ""}
              aria-current={locale === "en" ? "true" : undefined}
            >
              ENG
            </a>
          </div>

          <SocialLinks className={css.socials} />
        </div>
      )}
    </header>
  );
}

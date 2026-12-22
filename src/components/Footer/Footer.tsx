import ArrowIcon from "@/components/ArrowIcon/ArrowIcon";
import Container from "@/components/Container/Container";
import { FOOTER_LINKS, NAV_HREFS } from "@/config/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import css from "./Footer.module.css";

export default function Footer({
  copy,
  locale,
}: {
  copy: Dictionary;
  locale: Locale;
}) {
  return (
    <footer className={css.footer}>
      <Container className={css.inner}>
        <div className={css.left}>
          <div className={css.identity}>
            <a href={localePath(locale)} className={css.name}>
              <span>TETIANA SHUDRIA</span>
            </a>
          </div>

          <nav className={css.nav}>
            {NAV_HREFS.map((item) => (
              <a key={item.href} href={item.href} className={css.navLink}>
                {copy.header.nav[item.id]}
              </a>
            ))}
          </nav>
          <p className={css.copyright}>© 2026 Tetiana Shudria</p>
        </div>

        <div className={css.right}>
          <p className={css.specialty}>{copy.footer.specialty}</p>

          <div className={css.contacts}>
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={css.contactLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
                <span aria-hidden="true">
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

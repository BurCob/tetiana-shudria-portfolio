import Image from "next/image";
import ArrowCta from "@/components/ArrowCta/ArrowCta";
import Container from "@/components/Container/Container";
import { HERO_IMAGE_URL } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import css from "./Hero.module.css";

export default function Hero({ copy }: { copy: Dictionary["hero"] }) {
  return (
    <section className={css.hero}>
      <Container className={css.inner}>
        <div className={css.content}>
          <h1 className={css.name}>
            <span>TETIANA</span>
            <span>SHUDRIA</span>
          </h1>

          <div className={css.positionWrapper}>
            <div className={css.positionBackground} aria-hidden="true" />
            <h2 className={css.position}>UI/UX DESIGNER</h2>
          </div>

          <p className={css.description}>{copy.description}</p>

          <div className={css.buttons}>
            <ArrowCta href="#contacts" className={css.primaryButton}>
              {copy.discuss}
            </ArrowCta>

            <ArrowCta
              href="#services"
              variant="secondary"
              className={css.secondaryButton}
            >
              {copy.services}
            </ArrowCta>
          </div>
        </div>

        <div className={css.imageBackground} aria-hidden="true" />

        <div className={css.imageWrapper}>
          <Image

            src="https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/portrait_yktloe.png"
            alt="Tetiana Shudria"

            width={385}
            height={505}
            className={css.image}
            priority
          />
        </div>
      </Container>
    </section>
  );
}

//test

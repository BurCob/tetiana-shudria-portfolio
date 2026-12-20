import Container from "@/components/Container/Container";
import type { Dictionary } from "@/i18n/dictionaries";
import css from "./HowIWork.module.css";

export default function HowIWork({ copy }: { copy: Dictionary["howIWork"] }) {
  return (
    <section className={css.howIWork} id="how-i-work">
      <Container className={css.inner}>
        <div className={css.intro}>
          <h2 className={css.title}>{copy.title}</h2>
          <p className={css.description}>{copy.description}</p>
        </div>

        <div className={css.steps}>
          {copy.steps.map((step) => (
            <article className={css.step} key={step.number}>
              <span className={css.number}>{step.number}</span>
              <h3 className={css.stepTitle}>{step.title}</h3>
              <p className={css.stepDescription}>{step.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

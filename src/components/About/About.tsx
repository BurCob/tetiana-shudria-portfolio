import Image from "next/image";
import Container from "@/components/Container/Container";
import type { Dictionary } from "@/i18n/dictionaries";
import css from "./About.module.css";
import SkillsCloud from "./SkillsCloud/SkillsCloud";

const skills = [
  { title: "AI for Design", tone: "lime" },
  { title: "UI Design", tone: "gray" },
  { title: "Wireframing", tone: "gray" },
  { title: "Prototyping", tone: "white" },
  { title: "Website Design", tone: "white" },
  { title: "Visual Hierarchy", tone: "white" },
  { title: "User Flows", tone: "white" },
  { title: "Typography", tone: "lime" },
  { title: "UX Design", tone: "lime" },
  { title: "Color Theory", tone: "gray" },
  { title: "Responsive Design", tone: "white" },
] as const;

export default function About({ copy }: { copy: Dictionary["about"] }) {
  return (
    <section className={css.about} id="about">
      <Container className={css.inner}>
        <div className={css.imageWrapper}>
          <Image
            src="https://res.cloudinary.com/dprfmsunw/image/upload/f_auto,q_auto/img151_pkyqgd.png"
            alt={copy.imageAlt}
            fill
            priority
            sizes="(max-width: 1100px) 100vw, 655px"
            className={css.photo}
          />
        </div>

        <div className={css.content}>
          <h2 className={css.title}>{copy.title}</h2>

          <div className={css.description}>
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className={css.skillsTitle}>{copy.skillsTitle}</h3>

          <SkillsCloud skills={skills} />
        </div>
      </Container>
    </section>
  );
}

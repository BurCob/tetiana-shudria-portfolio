import Image from "next/image";
import ArrowCta from "@/components/ArrowCta/ArrowCta";
import css from "./Projects.module.css";

export type ProjectCardData = {
  slug: string;
  title: string;
  description: string;
  tags: readonly string[];
  caseUrl: string;
  image: string;
};

type ProjectCardProps = {
  project: ProjectCardData;
  viewCaseLabel: string;
  variant?: "featured" | "all";
};

export default function ProjectCard({
  project,
  viewCaseLabel,
  variant = "featured",
}: ProjectCardProps) {
  if (variant === "all") {
    return (
      <article className={css.allProjectCard}>
        <div className={css.allProjectImage}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 90vw"
            className={css.image}
          />
        </div>

        <div className={css.allProjectInfo}>
          <div className={css.allProjectText}>
            <h3 className={css.projectTitle}>{project.title}</h3>
            <p className={css.projectDescription}>{project.description}</p>
            <div className={css.tags}>
              {project.tags.map((tag) => (
                <span className={css.tag} key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <ArrowCta
            href={project.caseUrl}
            variant="muted"
            className={css.caseButton}
            external
          >
            {viewCaseLabel}
          </ArrowCta>
        </div>
      </article>
    );
  }

  return (
    <div className={css.projectText}>
      <h3 className={css.projectTitle}>{project.title}</h3>
      <p className={css.projectDescription}>{project.description}</p>
      <div className={css.tags}>
        {project.tags.map((tag) => (
          <span className={css.tag} key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

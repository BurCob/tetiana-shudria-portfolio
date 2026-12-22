"use client";

import Image from "next/image";
import { useState } from "react";
import ArrowCta from "@/components/ArrowCta/ArrowCta";
import ArrowIcon from "@/components/ArrowIcon/ArrowIcon";
import Container from "@/components/Container/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import ProjectCard from "./ProjectCard";
import css from "./Projects.module.css";

const projectMedia = [
  {
    slug: "vona",
    images: [
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto,q_auto/Project_Cover_pudpn8.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto,q_auto/Rectangle_3_m21v5g.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto,q_auto/Rectangle_4_w2a9ss.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto,q_auto/Rectangle_5_cwvezg.png",
    ],
    tags: ["Website Design", "Landing Page", "Client Project"],
    caseUrl:
      "https://www.behance.net/gallery/231494205/VONA-Website-design-for-cosmetologist",
  },
  {
    slug: "velika-krucha",
    images: [
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Project_Cover_1_s1fo9g.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Rectangle_6_1_eznwga.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Rectangle_7_1_edi8jc.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Rectangle_8_djncfq.png",
    ],
    tags: ["Website Design", "Landing Page", "Redesign", "Study case"],
    caseUrl: "https://www.behance.net/gallery/217497139/Velyka-Krucha",
  },
  {
    slug: "pyriatyn",
    images: [
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Project_Cover_2_zgmeqg.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Rectangle_9_vj80b4.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Rectangle_10_npdekn.png",
      "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Rectangle_11_xfbbuv.png",
    ],
    tags: ["Website Design", "Landing Page", "Redesign", "Study case"],
    caseUrl:
      "https://www.behance.net/gallery/256096045/Hotel-Pyryatyn-Landing-Page",
  },
] as const;

export default function Projects() {
  const { dictionary } = useLocale();
  const copy = dictionary.projects;

  const projects = projectMedia.map((media) => {
    const localized = copy.items.find((item) => item.slug === media.slug);

    return {
      ...media,
      title: localized?.title ?? media.slug,
      description: localized?.description ?? "",
    };
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [outgoingImage, setOutgoingImage] = useState<string | null>(null);
  const [imageDirection, setImageDirection] = useState<"next" | "prev">("next");
  const [showAllProjects, setShowAllProjects] = useState(false);

  const activeProject = projects[activeIndex];
  const activeImage = activeProject.images[activeImageIndex];

  const changeImage = (direction: "next" | "prev") => {
    if (outgoingImage) return;

    setOutgoingImage(activeImage);
    setImageDirection(direction);

    setActiveImageIndex((prev) =>
      direction === "next"
        ? (prev + 1) % activeProject.images.length
        : (prev - 1 + activeProject.images.length) % activeProject.images.length
    );
  };

  const selectProject = (index: number) => {
    setActiveIndex(index);
    setActiveImageIndex(0);
    setOutgoingImage(null);
  };

  const nextProject = () => {
    selectProject((activeIndex + 1) % projects.length);
  };

  const previousProject = () => {
    selectProject((activeIndex - 1 + projects.length) % projects.length);
  };

  const previewProjects = Array.from(
    { length: projects.length - 1 },
    (_, index) => projects[(activeIndex + index + 1) % projects.length]
  );

  return (
    <section className={css.projects} id="projects">
      <Container className={css.inner}>
        <div className={css.intro}>
          <h2 className={css.title}>{copy.title}</h2>
          <p className={css.description}>{copy.description}</p>
        </div>

        <div className={css.navigation}>
          <button
            type="button"
            className={css.navButton}
            onClick={previousProject}
            aria-label={copy.previous}
          >
            <svg
              width="117"
              height="22"
              viewBox="0 0 117 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.3457 21L1.3457 11L10.3457 1M1.3457 11H115.846"
                strokeWidth="2"
                strokeLinecap="round"
                stroke="currentColor"
              />
            </svg>
          </button>

          <button
            type="button"
            className={css.navButton}
            onClick={nextProject}
            aria-label={copy.next}
          >
            <svg
              width="117"
              height="22"
              viewBox="0 0 117 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M106.5 1L115.5 11L106.5 21M115.5 11L1 11"
                strokeWidth="2"
                strokeLinecap="round"
                stroke="currentColor"
              />
            </svg>
          </button>
        </div>

        <div className={css.gallery}>
          <div className={css.featured}>
            <div className={css.mainImage}>
              {outgoingImage && (
                <div
                  className={`${css.imageLayer} ${
                    imageDirection === "next"
                      ? css.imageExitNext
                      : css.imageExitPrev
                  }`}
                  onAnimationEnd={() => setOutgoingImage(null)}
                >
                  <Image
                    src={outgoingImage}
                    alt={activeProject.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 66vw"
                    className={css.image}
                  />
                </div>
              )}

              <div
                key={`${activeProject.slug}-${activeImageIndex}`}
                className={`${css.imageLayer} ${
                  imageDirection === "next"
                    ? css.imageEnterNext
                    : css.imageEnterPrev
                }`}
              >
                <Image
                  src={activeImage}
                  alt={`${activeProject.title} — ${copy.imageLabel} ${
                    activeImageIndex + 1
                  }`}
                  fill
                  sizes="(max-width: 900px) 100vw, 66vw"
                  className={css.image}
                />
              </div>

              <button
                type="button"
                className={`${css.imageNavButton} ${css.imagePrev}`}
                onClick={() => changeImage("prev")}
                aria-label={copy.previousImage}
              >
                <svg
                  width="14"
                  height="38"
                  viewBox="0 0 14 38"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.75 0.750122L12.75 19.5001L0.75 36.7501"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className={`${css.imageNavButton} ${css.imageNext}`}
                onClick={() => changeImage("next")}
                aria-label={copy.nextImage}
              >
                <svg
                  width="14"
                  height="38"
                  viewBox="0 0 14 38"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.75 0.750122L12.75 19.5001L0.75 36.7501"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className={css.projectInfo}>
              <ProjectCard
                project={{
                  slug: activeProject.slug,
                  title: activeProject.title,
                  description: activeProject.description,
                  tags: activeProject.tags,
                  caseUrl: activeProject.caseUrl,
                  image: activeProject.images[0],
                }}
                viewCaseLabel={copy.viewCase}
              />

              <ArrowCta
                href={activeProject.caseUrl}
                variant="muted"
                className={css.caseButton}
                external
              >
                {copy.viewCase}
              </ArrowCta>

              <button
                type="button"
                className={css.showAllButton}
                onClick={() => setShowAllProjects((prev) => !prev)}
              >
                <span>{showAllProjects ? copy.hideAll : copy.viewAll}</span>
                <ArrowIcon />
              </button>
            </div>
          </div>

          <div className={css.previewRail}>
            <div className={css.previewList}>
              {previewProjects.map((project) => {
                const index = projects.findIndex(
                  (item) => item.slug === project.slug
                );

                return (
                  <button
                    type="button"
                    className={css.preview}
                    key={project.slug}
                    onClick={() => selectProject(index)}
                    aria-label={`${copy.openProject} ${project.title}`}
                  >
                    <div className={css.previewImage}>
                      <Image
                        src={project.images[0]}
                        alt={project.title}
                        fill
                        sizes="350px"
                        className={css.image}
                      />
                    </div>

                    <div className={css.previewInfo}>
                      <span className={css.previewTitle}>{project.title}</span>
                      <span className={css.previewCategory}>
                        {copy.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {showAllProjects && (
          <div className={css.allProjects}>
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                variant="all"
                viewCaseLabel={copy.viewCase}
                project={{
                  slug: project.slug,
                  title: project.title,
                  description: project.description,
                  tags: project.tags,
                  caseUrl: project.caseUrl,
                  image: project.images[0],
                }}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

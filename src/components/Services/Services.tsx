"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ArrowCta from "@/components/ArrowCta/ArrowCta";
import Container from "@/components/Container/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import css from "./Services.module.css";

const serviceImages = [
  "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Service_Image_4_ytukjd.png",
  "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Service_Image_hwjdul.png",
  "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Service_Image_1_rmdxpg.png",
  "https://res.cloudinary.com/dprfmsunw/image/upload/f_auto/q_auto/Service_Image_2_iuni4o.png",
] as const;

export default function Services() {
  const { dictionary } = useLocale();
  const copy = dictionary.services;
  const services = copy.items.map((item, index) => ({
    ...item,
    image: serviceImages[index],
  }));

  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(1);

  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeService = services[activeIndex];

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 600px)");

    let observer: IntersectionObserver | null = null;

    const observeServices = () => {
      observer?.disconnect();

      if (!mobileQuery.matches) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const index = Number(entry.target.getAttribute("data-index"));

            setRevealedCount((current) => Math.max(current, index + 1));
          });
        },
        {
          rootMargin: "-15% 0px -25% 0px",
          threshold: 0,
        }
      );

      itemRefs.current.forEach((item) => {
        if (item) observer?.observe(item);
      });
    };

    observeServices();
    mobileQuery.addEventListener("change", observeServices);

    return () => {
      observer?.disconnect();
      mobileQuery.removeEventListener("change", observeServices);
    };
  }, []);

  const handleServiceClick = (index: number) => {
    setActiveIndex(index);
    setRevealedCount((current) => Math.max(current, index + 1));
  };

  return (
    <section className={css.services} id="services">
      <Container className={css.inner}>
        <div className={css.content}>
          <div className={css.intro}>
            <h2 className={css.title}>{copy.title}</h2>
            <p className={css.description}>{copy.description}</p>
          </div>

          <div className={css.serviceList}>
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              const isRevealed = index < revealedCount;

              return (
                <div className={css.serviceCard} key={service.title}>
                  <button
                    ref={(element) => {
                      itemRefs.current[index] = element;
                    }}
                    data-index={index}
                    type="button"
                    className={`${css.serviceItem} ${
                      isActive ? css.serviceItemActive : ""
                    } ${isRevealed ? css.serviceItemRevealed : ""}`}
                    onClick={() => handleServiceClick(index)}
                    aria-pressed={isActive}
                  >
                    <span className={css.indicator} aria-hidden="true" />

                    <span className={css.serviceText}>
                      <span className={css.serviceTitle}>{service.title}</span>
                      <span className={css.serviceDescription}>
                        {service.description}
                      </span>
                    </span>
                  </button>

                  {isRevealed && (
                    <div className={css.mobileImageWrapper}>
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 600px) 350px, 0px"
                        className={css.serviceImage}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className={css.imageWrapper}>
          <Image
            key={activeService.image}
            src={activeService.image}
            alt={activeService.imageAlt}
            fill
            sizes="(max-width: 1100px) 100vw, 655px"
            className={css.serviceImage}
            priority={activeIndex === 0}
          />
        </div>

        <ArrowCta href="#contacts" className={css.contactButton}>
          {copy.discuss}
        </ArrowCta>
      </Container>
    </section>
  );
}

"use client";

import { useState, type FocusEvent, type FormEvent } from "react";
import Container from "@/components/Container/Container";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import { EMAIL_REGEX, PROJECT_VALUES } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import css from "./Contacts.module.css";
import toast from "react-hot-toast";

export default function Contacts() {
  const { locale, dictionary } = useLocale();
  const copy = dictionary.contacts;
  const projectOptions = PROJECT_VALUES.map((value) => ({
    value,
    label: copy.projectOptions[value],
  }));

  const [projectValue, setProjectValue] = useState("");
  const [projectOpen, setProjectOpen] = useState(false);
  const [formValues, setFormValues] = useState({
    name: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isContactInfoFilled =
    formValues.name.trim() !== "" && formValues.phone.trim() !== "";

  type FieldName = "name" | "phone" | "email" | "project" | "message";

  const [errors, setErrors] = useState<Record<FieldName, boolean>>({
    name: false,
    phone: false,
    email: false,
    project: false,
    message: false,
  });

  const validateField = (name: FieldName, value: string) => {
    if (name === "name") {
      return value.trim().length < 3;
    }

    if (name === "phone") {
      return !/^\d+$/.test(value);
    }

    if (name === "email" && value.trim()) {
      return !EMAIL_REGEX.test(value);
    }

    return false;
  };

  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.currentTarget;

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name as FieldName, value),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formElement = event.currentTarget;
    const data = new FormData(formElement);

    const nextErrors: Record<FieldName, boolean> = {
      name: validateField("name", String(data.get("name") ?? "")),
      phone: validateField("phone", String(data.get("phone") ?? "")),
      email: validateField("email", String(data.get("email") ?? "")),
      project: false,
      message: false,
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const pageUrl = window.location.href;
      const searchParams = new URLSearchParams(window.location.search);
      const utm: Record<string, string> = {};

      for (const key of [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
      ]) {
        const value = searchParams.get(key);
        if (value) utm[key] = value;
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          project: data.get("project"),
          message: data.get("message"),
          locale,
          pageUrl,
          ...(Object.keys(utm).length ? { utm } : {}),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || copy.sendError);
      }

      toast.success(copy.success);

      formElement.reset();

      setFormValues({
        name: "",
        phone: "",
      });

      setProjectValue("");
      setProjectOpen(false);

      setErrors({
        name: false,
        phone: false,
        email: false,
        project: false,
        message: false,
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : copy.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={css.contacts} id="contacts">
      <Container className={css.inner}>
        <div className={css.info}>
          <h2 className={css.title}>
            {copy.titleLine1}
            <span>{copy.titleLine2}</span>
          </h2>

          <p className={css.description}>{copy.description}</p>

          <SocialLinks className={css.socials} />
        </div>

        <form className={css.form} onSubmit={handleSubmit} noValidate>
          <div className={css.field}>
            <label htmlFor="name">{copy.name}</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder={copy.namePlaceholder}
              required
              value={formValues.name}
              onChange={(e) => {
                const value = e.target.value;

                if (/^[a-zA-Zа-яА-ЯіІїЇєЄґҐ'’\-\s]*$/.test(value)) {
                  setFormValues({ ...formValues, name: value });
                }
              }}
              onBlur={handleBlur}
              aria-invalid={errors.name}
            />
          </div>

          <div className={css.field}>
            <label htmlFor="phone">{copy.phone}</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+380 (50) 12  34 567"
              required
              value={formValues.phone}
              onChange={(e) =>
                setFormValues({
                  ...formValues,
                  phone: e.target.value.replace(/\D/g, ""),
                })
              }
              onBlur={handleBlur}
              aria-invalid={errors.phone}
            />
          </div>

          <div className={css.field}>
            <label htmlFor="email">{copy.email}</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="example@email.com"
              onBlur={handleBlur}
              aria-invalid={errors.email}
            />
          </div>

          <div className={`${css.field} ${css.projectField}`}>
            <label id="project-label">{copy.project}</label>

            <input type="hidden" name="project" value={projectValue} />

            <button
              type="button"
              className={css.projectTrigger}
              disabled={!isContactInfoFilled}
              data-selected={Boolean(projectValue)}
              aria-labelledby="project-label"
              aria-expanded={projectOpen}
              onClick={() => setProjectOpen((prev) => !prev)}
            >
              <span>
                {projectOptions.find((option) => option.value === projectValue)
                  ?.label || copy.projectPlaceholder}
              </span>

              <span className={css.projectArrow} />
            </button>

            {projectOpen && isContactInfoFilled && (
              <ul className={css.projectOptions} role="listbox">
                {projectOptions.map((option) => (
                  <li key={option.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={projectValue === option.value}
                      onClick={() => {
                        setProjectValue(option.value);
                        setProjectOpen(false);
                        setErrors((prev) => ({ ...prev, project: false }));
                      }}
                    >
                      {option.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className={`${css.field} ${css.messageField}`}>
            <label htmlFor="message">{copy.message}</label>
            <textarea
              id="message"
              name="message"
              placeholder={copy.messagePlaceholder}
              rows={3}
            />
          </div>

          <button
            className={css.submitButton}
            type="submit"
            disabled={isSubmitting}
          >
            {copy.submit}
          </button>
        </form>
      </Container>
    </section>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import ArrowIcon from "@/components/ArrowIcon/ArrowIcon";
import css from "./ArrowCta.module.css";

type ArrowCtaProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "muted";
  external?: boolean;
};

export default function ArrowCta({
  href,
  children,
  className,
  variant = "primary",
  external = false,
}: ArrowCtaProps) {
  const classes = [css.cta, css[variant], className].filter(Boolean).join(" ");

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>{children}</span>
        <ArrowIcon />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span>{children}</span>
      <ArrowIcon />
    </Link>
  );
}

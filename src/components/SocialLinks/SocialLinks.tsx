import { SOCIAL_LINKS } from "@/config/site";

type SocialLinksProps = {
  className?: string;
};

export default function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={className}>
      {SOCIAL_LINKS.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
        >
          {/* Local SVG icons are served as static assets. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={link.icon} alt="" />
        </a>
      ))}
    </div>
  );
}

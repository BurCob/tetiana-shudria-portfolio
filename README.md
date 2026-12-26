# Tetiana Shudria — UI/UX Portfolio

Bilingual portfolio for Tetiana Shudria, a UI/UX designer. Ukrainian is the default at `/`, and the full English edition is served at `/en`.

Live site: [https://tetiana-shudria-portfolio.burcob.online](https://tetiana-shudria-portfolio.burcob.online)

## Screenshots

### Desktop hero — Ukrainian

![Desktop Ukrainian hero](docs/images/desktop-ua-hero.png)

### Desktop hero — English

![Desktop English hero](docs/images/desktop-en-hero.png)

### Mobile hero

![Mobile hero](docs/images/mobile-hero.png)

### Contact form

![Contact form](docs/images/contact-form.png)

## Features

- Single-page portfolio with projects, services, process, about, and contact sections
- Working `UA / ENG` switcher that keeps the current section anchor
- Contact form with client and server validation, SMTP delivery, and optional CRM webhook forwarding
- Technical SEO for both locales: canonical URLs, hreflang, Open Graph, Twitter cards, JSON-LD, sitemap, and robots

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for Ukrainian or [http://localhost:3000/en](http://localhost:3000/en) for English.

### Contact form environment

The contact API sends mail through SMTP and can also forward each valid submission to the BurCob Workspace CRM. Copy `.env.example` to `.env.local`:

```bash
SMTP_HOST=smtp.zoho.eu
SMTP_PORT=587
SMTP_USER=your-mailbox-address
SMTP_APP_PASSWORD=your-app-password
CONTACT_EMAIL=inbox-for-enquiries

# Optional. Both values are required to forward leads to the CRM.
# Example: https://kanban.burcob.online/api/crm/inbound/{sourceId}
CRM_WEBHOOK_URL=
CRM_WEBHOOK_TOKEN=
```

`CRM_WEBHOOK_URL` and `CRM_WEBHOOK_TOKEN` are server-only. Do not prefix them with `NEXT_PUBLIC_`, and do not expose them in client code, logs, or API responses. When both are set, each valid `POST /api/contact` submission is forwarded server-to-server with a 7-second timeout. SMTP stays the backup channel: a CRM failure does not fail the form when email succeeds, and a CRM `201` still returns success when SMTP is unavailable or fails. If either CRM variable is missing, forwarding is skipped.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Typecheck |
| `npm test` | Run CRM webhook unit tests |

## Project structure

```text
src/app/(uk)/          Ukrainian route and metadata
src/app/en/            English route and metadata
src/components/        Page sections and shared UI
src/config/site.ts     Navigation, social links, and form constants
src/i18n/              Locale config and dictionaries
public/og.png          Open Graph image
docs/images/           README screenshots
```

## SEO

- `/` uses `lang="uk"` and `/en` uses `lang="en"`
- Bidirectional `hreflang` alternates for `uk`, `en`, and `x-default`
- Localized JSON-LD for `Person`, `WebSite`, and `ProfilePage`
- `sitemap.xml` lists both canonical URLs with a stable `lastmod` date

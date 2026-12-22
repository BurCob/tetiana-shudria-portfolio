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
- Contact form with client and server validation
- Technical SEO for both locales: canonical URLs, hreflang, Open Graph, Twitter cards, JSON-LD, sitemap, and robots

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for Ukrainian or [http://localhost:3000/en](http://localhost:3000/en) for English.

### Contact form environment

The contact API sends mail through Gmail SMTP. Create a `.env.local` file:

```bash
SMTP_USER=your-gmail-address
SMTP_APP_PASSWORD=your-app-password
CONTACT_EMAIL=inbox-for-enquiries
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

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

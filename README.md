# Faisal Ashfaq Raja: portfolio

[![CI](https://github.com/rajafaisal31059/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/rajafaisal31059/portfolio/actions/workflows/ci.yml)

My personal site. It shows who I am, what I've built and how to reach me, in under a minute.

The look is papercraft: cut paper, tape and hard shadows. It shares its colours and fonts with [papercue](#about-papercue), the pool game I'm building, so the two read as one body of work.

![The top of the site: a headline, three buttons and a paper-cut pool table](docs/preview-hero.png)

![The career timeline: degrees and jobs as paper strips on a year ruler, with a pin at today](docs/preview-timeline.png)

## Stack

- **Next.js 16** (App Router) and **React 19**, written in **TypeScript** (strict)
- **CSS Modules** with design tokens as CSS custom properties. No UI library.
- **Vitest** for unit tests, **ESLint** and **Prettier** for code quality
- **GitHub Actions** runs every check on each push and pull request
- Hosted on **Vercel**

## How it's built

- **Static by design.** Every route is prerendered at build time. There's no per-request work, so the page is fast and cheap to host.
- **Content is data.** Everything the site says lives in typed modules in [`src/content`](src/content). Components only render it, so I can update my CV in one place.
- **The timeline is tested logic.** [`layoutTimeline`](src/lib/timeline.ts) turns date ranges into bar positions on a shared year axis. The tests cover the date maths, sorting and edge cases.
- **The writing style is enforced.** A [content test](src/content/content.test.ts) fails the build on em dashes or buzzwords, and checks that every link is HTTPS.
- **Accessible.** It has semantic landmarks, a skip link and one `h1` with headings in order. Every image has alt text and external links are announced. The animation respects `prefers-reduced-motion`. The chart is backed by a real ordered list, so it reads in order without the visuals.
- **Ready to share.** It has full metadata, a generated Open Graph card, Person structured data (JSON-LD), a sitemap and robots.txt.
- **Hardened.** It sends baseline security headers and hides the `X-Powered-By` header.

## Project structure

```text
src/
├── app/                 Routes, root layout, metadata, OG image, icons, sitemap, 404
├── components/
│   ├── illustrations/   The paper-cut pool table (SVG)
│   ├── layout/          Header and footer
│   ├── sections/        Hero, papercue, timeline, experience, projects, skills, contact
│   └── ui/              PaperCard, Tape, ButtonLink, ChipList, Section, Hills
├── content/             Typed site content and its tests
├── lib/                 Date and timeline logic (tested), class helpers, site config
└── assets/              papercue screenshots and fonts for the OG image
```

## Running it locally

You need Node.js 20.9 or later (`.nvmrc` pins 24).

```bash
npm ci
npm run dev     # http://localhost:3000
```

| Script              | What it does                            |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Start the dev server                    |
| `npm run build`     | Build for production                    |
| `npm start`         | Serve the production build              |
| `npm run lint`      | Run ESLint                              |
| `npm run typecheck` | Generate route types, then run `tsc`    |
| `npm test`          | Run the unit tests once                 |
| `npm run format`    | Format everything with Prettier         |
| `npm run check`     | Format check, lint, typecheck and tests |

### Environment

| Variable               | Purpose                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Optional. The public URL for canonical links and the sitemap. On Vercel it falls back to the production URL. |

## About papercue

papercue is a cosy papercraft pool game for iOS and Android that I'm building in React Native. I wrote its physics engine myself in TypeScript, and a solver proves every level can be won. The code is in a private repo for now. The screenshots here are from its design files.

## Licence

The code is under the [MIT licence](LICENSE). The written content, my personal details and the papercue screenshots and artwork are not covered by it. Please don't reuse them.

Fredoka and Nunito are used under the SIL Open Font License; see [`src/assets/fonts`](src/assets/fonts).

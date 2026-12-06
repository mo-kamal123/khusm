# KHUSM

Phase 1: project initialization only. No website sections, design system components, or animation infrastructure have been implemented.

## Local development

Requires Node.js 20.9 or newer and npm. Initial setup used Node.js 22.19.0.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The home route is a minimal setup placeholder.

```sh
npm run lint
npm run build
npm start
```

Stop the development server before testing the production server on the same port.

## Foundation

- Next.js App Router with JavaScript and React Server Components by default.
- Tailwind CSS and ESLint using the generated Next.js configuration.
- `@/*` resolves to `src/*` through `jsconfig.json`.
- Geist Sans and Geist Mono use `next/font` for optimized, self-hosted font output. A first build requires access to Google Fonts to download font files.
- Global styles live in `src/styles/globals.css`. The neutral background and foreground variables are provisional; the full design system is deferred to Phase 2.

## Installed libraries

- `gsap`: future timelines, ScrollTrigger, and SplitText (plugins are included in the package).
- `@gsap/react`: future React animation lifecycle and cleanup through `useGSAP`.
- `lenis`: future smooth scrolling integration.
- `lucide-react`: future interface icons.

These libraries are installed only. Plugin registration, providers, scrolling loops, and animation components belong to later phases.

## Structure

```text
src/
  app/                    Routes, root layout, and metadata
  components/
    layout/               Future shared layout
    sections/             Future website sections
    animations/           Future animation components
    providers/            Future client providers
    ui/                   Future reusable UI
  hooks/                  Future React hooks
  lib/                    Future shared utilities and animation configuration
  constants/              Future centralized website content
  styles/                 Global CSS and foundation variables
public/
  images/
  videos/
  fonts/
  icons/
```

Empty directories contain `.gitkeep` files so they can be retained in version control. There is no `types` directory because this project uses JavaScript.

## Scope

Phase 1 stops at the project foundation. Phase 2 and all website sections require a separate approval to begin.

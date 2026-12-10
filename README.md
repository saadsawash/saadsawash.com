# saadsawash.com

Personal website of Saad Sawash, Full-Stack Software Engineer. Built with Next.js 16 (App Router),
TypeScript and CSS Modules. Every component is developed and documented in Storybook.

## Quality rules

- **Zero warnings.** Lint runs with `--max-warnings=0`, and `build:strict` / `build-storybook:strict`
  fail if the build prints any warning. CI also fails if `npm ci` warns.
- **Tests come with the code.** Pure logic gets unit tests; every component gets stories with `play`
  checks that run as tests in Chromium, with accessibility violations as failures; pages get
  Playwright tests against the production build, which also fail on any console warning or error.
- **Native Next.js first.** Fonts (`next/font`), images (`next/image`), metadata, icons, robots and
  sitemap all use built-in features. Add a dependency only when Next.js has no equivalent.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server at http://localhost:3000 |
| `npm run storybook` | Component workshop and docs at http://localhost:6006 |
| `npm run lint` / `npm run typecheck` | ESLint (no warnings allowed) / TypeScript |
| `npm test` | Unit tests + all stories as component tests |
| `npm run build:strict` | Production build, failing on any warning |
| `npm run test:e2e` | Playwright tests against the production build (run a build first) |
| `npm run build-storybook:strict` | Static Storybook, failing on any warning |

Requires Node.js 24.15 or newer (see `.nvmrc`).

## Project layout

```
src/
  app/          Routes, layout, metadata, icons, robots and sitemap
  components/   One folder per component: .tsx, .module.css, .stories.tsx
  content/      site.ts: all copy and data (edit wording here, not in components)
  lib/          Pure helpers with unit tests (time zones, structured data)
  docs/         Storybook docs pages
e2e/            Playwright tests
scripts/        fail-on-warnings.mjs (used by the strict build scripts)
```

## Content rules

Only confirmed promises go on the page. Testimonials are verbatim excerpts from LinkedIn
recommendations. In `src/content/site.ts`, a project card shows its Stack row only once `stack` is set,
and "Read the case study" only once `caseStudyHref` is set.

## Security and SEO

- **Headers:** `next.config.ts` sends a Content-Security-Policy (self-hosted assets only, no framing),
  `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` on every route. Vercel adds HSTS.
  If you add a third-party script, font or embed, allow its origin in the CSP or it will be blocked.
- **Structured data:** the homepage includes schema.org `Person` JSON-LD built from `person` in
  `src/content/site.ts`.
- **404:** `src/app/not-found.tsx` renders the branded `NotFoundSection` for unknown URLs.

## Domain and DNS

`saadsawash.com` is registered at Namecheap and served by Vercel; `www` redirects (308) to the apex.

| Record | Host | Points to |
|---|---|---|
| A | `@` | Vercel (`216.198.79.1`) |
| CNAME | `www` | Vercel (project-specific `*.vercel-dns-017.com`, see Vercel → Domains) |
| MX | `@` | Zoho Mail (`mx`, `mx2`, `mx3.zoho.com`), under Namecheap Mail Settings |
| TXT | `@` | SPF: `v=spf1 include:zohomail.com ~all` |
| TXT | `zmail._domainkey` | Zoho DKIM key (from Zoho Admin Console → Domains → Email Configuration) |
| TXT | `_dmarc` | `v=DMARC1; p=none;` |

Subdomains can point elsewhere (for example a CNAME to `<user>.github.io` for GitHub Pages) without
affecting the main site or email.

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`) runs three parallel jobs on every push and pull request:
checks (lint, types, unit tests), Storybook (component tests and build) and e2e (strict production build
and Playwright). Deployment is handled by Vercel's Git integration: every pull request gets a preview URL,
and `main` deploys to production. Dependabot opens weekly grouped update PRs.

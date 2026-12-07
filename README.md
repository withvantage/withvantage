# Vantage Studio: Astro + Sanity

Astro site and Sanity Studio configuration for the Webflow migration. The original Webflow export and CSVs remain in `tci-code-export/` and `cms-csv/` as read-only migration sources.

## Local setup

```sh
npm install
cp .env.example .env
npm run dev
```

Set `SITE_URL` to the canonical production origin before building. Sanity's public project ID and dataset are configured in `.env.example`. The read token is not needed for public reads; `SANITY_API_TOKEN` is required only by the CMS importer and must be a write token kept server-side.

The hosted Sanity Studio is available at [https://vantage-studio.sanity.studio/](https://vantage-studio.sanity.studio/). Sign in with an account that has access to the Vantage Studio project, then edit and publish documents there. Run the Studio locally with `npm run sanity`. Sign in with `npx sanity login` before deploying schema changes or creating an API token for the importer.

Build the Studio bundle separately with `npm run sanity:build`; it writes to `sanity/dist/` so it cannot overwrite Astro's website output in `dist/`.

## CMS schema and import

The local Studio schemas live under `sanity/schemas/`. After CLI sign-in, deploy with:

```sh
npm run sanity:deploy
```

Set `SANITY_API_TOKEN` in `.env`, then import or update the CSV content:

```sh
npm run migrate:cms
```

The importer uses stable IDs based on Webflow item IDs, uploads unique CMS images, resolves insight categories to Sanity references, and writes a migration report to `docs/cms-migration-report.json`. The Webflow service marked draft stays a Sanity draft. Re-running the importer replaces the same migration documents instead of creating duplicates.

## Build and deploy

```sh
npm run check
npm run build
npm run preview
```

Vercel settings are in `vercel.json`; `.vercelignore` prevents credential files, CMS CSVs, original export asset directories, and generated outputs from being uploaded. It retains the original HTML templates required at build time. The app builds to Astro's static output (`dist/`) and redirects legacy `.html` paths to their slash routes. A preview was deployed to the existing Vercel project for `www.withvantage.studio`; that project remains connected to the Webflow repository, so connect a dedicated Astro repository before enabling automatic migration builds. Astro reads published Sanity content at build time.

## Important handoff state

- The `Vantage Studio` Sanity project (`f79xyvxj`) and `production` dataset are provisioned with the local Studio schema deployed.
- All five collections (8 records total) and five unique CMS image assets are imported. The CMS migration report confirms matching counts and no failures.
- The importer was run repeatedly; stable IDs preserve idempotency. Insight category references and rich text were verified.
- The Vercel production project identifies `https://www.withvantage.studio` as its current production URL; `.env.example` uses that origin for canonical metadata and sitemap URLs.
- `docs/redirect-inventory.csv` is the current exported route mapping; validate it against the live Webflow domain and sitemap before cutover.
- The workspace does not contain a Git repository. The existing Vercel project is `project-hj5re` in team `withvantages-projects`, connected to `withvantage/withvantage` on `main`; no persistent Vercel environment variables are configured. The migration preview is [available here](https://project-hj5re-m8nccsog8-withvantages-projects.vercel.app) and is protected by Vercel Authentication. Its build used one-off `SITE_URL` and public Sanity config values; production was not changed. Connect a dedicated migration Git repository and add those build variables to Vercel before production cutover.
- Final release QA remains open: visual review covered the homepage/article and mobile navigation spot checks, while all-page responsive comparison, Webflow IX motion review, utility form behavior, and live-domain redirect validation remain outstanding. Implemented client-side behavior covers nav menus/dropdowns, homepage video, and FAQs.
- The generated site is static and has 0 reported vulnerabilities in its production-only dependency graph (`npm audit --omit=dev`). The local Sanity Studio/build toolchain has 17 advisories (15 moderate, 2 high); these packages are development-only and are not shipped with `dist/`.

## Routes generated from the audited source

Static routes: `/`, `/about/`, `/contact/`, `/industries/`, `/insights/`, `/legal/`, `/pricing/`, `/projects/`, `/services/`, `/solutions/`, `/starter-components/`, `/style-guide/`, and `/401/`; the custom 404 page is emitted as `404.html`.

Published CMS routes: `/industries/energy/`, `/insights/blog-title-heading-will-go-here/`, `/solutions/solution-slug/`, and `/insights/category/{deep-tech-marketing,climate-energy,fundraising,enterprise-sales}/`. The service record is a Webflow draft and remains unpublished in Sanity, so it has no public detail route.

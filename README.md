# Aldy Putra Manurung · Engineering portfolio

An English-language personal website for Aldy’s projects in computer networking, backend engineering and IoT. The site uses Next.js, TypeScript and a static export. Each article links directly to the original Indonesian publication on Medium.

**Live portfolio:** [Aldy Putra Manurung](https://aldy0125.github.io/personal-portfolio-website/)

## Local development

Use Node.js 22 or 24 with pnpm. From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Content

- `lib/profile.ts` holds public social links, articles and contact information.
- `lib/projects.ts` holds the six featured repositories and the text in the project dialogs.
- `app/page.tsx` contains the introduction, experience and education sections.
- Replace `public/Aldy-Putra-Manurung-CV.pdf` to update the downloadable résumé.
- Project covers are illustrations, not live telemetry or application screenshots. DM Sans is bundled under the SIL Open Font License in `app/fonts/OFL.txt`.
- The previous project catalogue remains available in `lib/portfolio-data.ts` for reference. It does not supply the current contact information.

## Build and deploy

`pnpm build:pages` generates the static site for `https://aldy0125.github.io/personal-portfolio-website/`, checks internal references and metadata, and writes `out/.nojekyll`. No backend or API key is required.

Use **Settings → Pages → Deploy from a branch → gh-pages → / (root)**. The gh-pages branch contains only the exported site. After changing main, run the build again, then publish the complete contents of out, including hidden files, to gh-pages. Updates to main do not automatically refresh this branch.

For a different deployment, set `SITE_URL` to the canonical address with a trailing slash and `PAGES_BASE` to the path prefix without its trailing slash (empty for a root site). Use `pnpm build` followed by `pnpm check:export`. Set `PRIVATE_PREVIEW=1` for a non-indexable preview.

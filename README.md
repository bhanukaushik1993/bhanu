# bhanu.digital

Personal brand site for **Bhanu Pratap Kaushik**: marketing leadership, analytics and AI-enabled execution.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Motion is CSS-only (keyframes plus scroll-driven animations), so pages ship almost no JavaScript beyond React itself.

> **Not ready to launch yet.** Every metric, brand name, photo and case study is marked as needing owner approval. Work through [`docs/2026-10-18-publication-review.md`](docs/2026-10-18-publication-review.md) before going live.

---

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run check        # all three
```

Requires Node 20.9+ (built and tested on Node 22).

### Static preview (no server)

```bash
STATIC_PREVIEW=1 npm run build   # writes a plain static site to out/
```

Images are served unresized in this mode, so use it for sharing previews, not for production.

### Preview draft articles

Draft articles never render in a normal build. To preview them (pages are marked `noindex`):

```bash
SHOW_DRAFTS=1 npm run build && npm start
```

---

## Where content lives

All copy that might change is in data files, not layout code. Every public claim carries approval fields:

| Field | Meaning |
|---|---|
| `showOnSite` | Your switch: render this item publicly |
| `approvedForPublic` | Record that you've confirmed the claim or permission (launch gate) |
| `source` | Where the claim came from |
| `approvalNotes` | What still needs checking |

| What | File |
|---|---|
| Name, headline, nav, LinkedIn, email, resume link | `src/content/site.ts` |
| Career timeline | `src/content/career.ts` |
| Brand logo wall | `src/content/brands.ts` |
| Homepage proof metrics | `src/content/metrics.ts` |
| Case studies (3 shown, 3 hidden drafts) | `src/content/case-studies.ts` |
| Working principles | `src/content/principles.ts` |
| "Ways to work together" offers | `src/content/pathways.ts` |
| Photos, captions, consent flags | `src/content/photos.ts` |
| Tool reviews | `src/content/tools.ts` |
| Articles (Markdown) | `content/insights/*.md` |

### Common edits

- **Hide a metric, brand, photo or case study:** set `showOnSite: false`.
- **Show an agency-side brand:** in `brands.ts`, set that brand's `showOnSite` and `approvedForPublic` to `true`. The "Agency-side experience" block appears automatically once at least one is visible.
- **Add an email address:** set `email` in `site.ts`. The contact page shows it automatically. Until then, LinkedIn is the only contact route (by design: no invented addresses).
- **Add a public resume:** put the approved PDF in `public/` and set `resumeUrl` in `site.ts`.
- **Sample article:** `content/insights/2026-10-20-sample-article.md` (`status: sample`) shows the article layout. It is never indexed, and it is hidden when you set `insightsConfig.showSamples` to `false` in `site.ts` (do this before launch).
- **Article from a YouTube video:** add `videoUrl: https://www.youtube.com/watch?v=...` to the front matter and a "Watch the video" button appears.
- **Publish an article:** in its Markdown front matter set `status: published` and a real `publishedAt` date (`2026-11-02`). It then appears on `/insights`, the homepage, the sitemap and RSS. Reading time and table of contents are generated from the content.
- **Hide the "Currently writing" list:** set `insightsConfig.showUpcomingTitles` to `false` in `site.ts`.
- **Add a tool review:** add an entry to `tools.ts` with `method: "first-hand"` or `"desk-research"` and `published: true`.

### Replacing or adding photos

1. Put the original file in `source-assets/originals/` (originals are never modified).
2. Add it to the manifest in `scripts/2026-10-18-optimize-images.mjs` and run `npm run images`. This writes a rotated, resized, metadata-stripped JPEG (GPS data removed) to `src/assets/photos/`.
3. Import it in `src/content/photos.ts` with alt text, an optional factual caption and consent flags.

`next/image` then serves AVIF/WebP at the right size for each screen.

HEIC files: sharp's prebuilt binary can't decode HEVC, so `IMG_6074.HEIC` was converted once with Python (`pillow-heif`) into `source-assets/converted/IMG_6074.jpg`.

---

## Structure

```
src/app/                 routes (/, /about, /work, /work/[slug], /insights, /insights/[slug], /tools, /contact, 404)
                         plus sitemap.ts, robots.ts, rss.xml, opengraph-image, icons
src/components/layout/   header (only client component on most pages), footer, wordmark
src/components/home/     homepage sections
src/components/ui/       buttons, cards, case-study art, labels
src/content/             editable data (see above)
src/lib/                 Markdown loader, JSON-LD helpers
src/app/globals.css      design tokens (@theme) and the motion system
content/insights/        article Markdown
source-assets/           untouched originals + converted HEIC
docs/                    asset report, publication review, design rationale
```

### Design tokens

Colours, fonts, type scale, easing and widths are defined once in the `@theme` block at the top of `src/app/globals.css`, using the brand pack palette (carbon `#111210`, ivory `#F2EFE6`, acid lime `#D7FF36`, cobalt `#4169FF`). Fonts are self-hosted: Inter for headings and body, and EB Garamond italic (the brand serif) for short accent words. Both are SIL Open Font License.

### Brand assets (added 20 October 2026)

- **Logo:** `public/brand/logo.svg` is a sprite with the full lockup (`#logo`) and the monogram (`#mark`). The wordmark is outlined from EB Garamond, so no extra font loads. The originals from the brand pack are in `source-assets/brand-pack/`.
- **Icons and share image:** `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `public/brand/og-image.png` and `src/app/manifest.ts`.
- **Hero animation:** `public/media/hero-*.mp4|webm` (silent loop, 0.3–0.6 MB) and `reel-720.mp4` (with sound, opened from "Watch with sound"). The loop only loads after the page has finished loading, and is skipped on data saver, 2G and reduced motion. The source videos are in `source-assets/reel/`.
- **Brand logo wall:** the originals are in `source-assets/brand-logos/originals/`. Run `python3 scripts/2026-10-20-convert-brand-logos.py <originals> <rasterised-svgs> public/brand-logos <sizes.json>` to make the one-colour WebP files, then add each size to `logoSizes` in `src/content/brands.ts`. Brands without a file show their name in type.
- **Replaced files** are kept in `archive/2026-10-20-replaced/` (not part of the build).

### Motion and accessibility

- Hero headline is real text, painted from the first frame; the entrance "wipe" is an overlay that slides off it.
- Scroll reveals, parallax and the drifting type band use CSS `animation-timeline`. Browsers without support show the finished static state.
- Everything non-essential is off under `prefers-reduced-motion: reduce`.
- Scroll reveals never use opacity, so text never renders at reduced contrast.

---

## Checks run (18 October 2026)

- `npm run typecheck`, `npm run lint`, `npm run build`: all pass.
- Lighthouse 13 (local production build, simulated mobile throttling): Accessibility 100, Best Practices 100, SEO 100 on all pages tested. Performance: homepage 84–96 mobile (varies run to run on the build machine), 100 desktop; inner pages 94–99 mobile.
- Playwright screenshots at 1440×900 and 390×844, with and without reduced motion. No console errors.

PageSpeed Insights itself can only be run once the site is on a public URL; re-check after deployment.

---

## Deploying to bhanu.digital

The site is hosted on **Namecheap shared hosting** (cPanel). GitHub Actions builds it as plain files (`STATIC_EXPORT=1 npm run build` writes `out/`) and uploads them over FTPS on every push to `main`. That workflow is `.github/workflows/deploy.yml`.

Setup, the secrets to add, the dry run and how to check a deploy are all in [docs/2026-10-20-deploy-to-namecheap.md](docs/2026-10-20-deploy-to-namecheap.md). Apache settings (404 page, caching, optional HTTPS redirect) live in `public/.htaccess` and deploy with the site.

Shared hosting can't resize images on request, so the export ships the already-compressed originals. A Node host such as Vercel would add automatic AVIF/WebP sizing if you ever move.

Not configured (deliberately): analytics, cookie banner, newsletter. Add them only once they're actually connected. A `/privacy` page will be needed for analytics, and is good practice now that the lead form collects details.

---

## Public-launch checklist

- [ ] Work through every item in `docs/2026-10-18-publication-review.md`
- [ ] Confirm employment agreements and confidentiality obligations allow each metric
- [ ] Get consent from identifiable people in any photo you keep visible
- [ ] Rewrite the "What I took from it" lines in each case study in your own words
- [ ] Decide on agency-side brands; enable only confirmed ones
- [ ] Add a public email (optional) and approved resume PDF (optional)
- [ ] Deploy, point the domain, then run PageSpeed Insights on the live URL
- [ ] Submit `https://bhanu.digital/sitemap.xml` in Google Search Console

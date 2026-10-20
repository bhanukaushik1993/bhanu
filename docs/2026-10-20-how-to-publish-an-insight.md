# How to publish an Insights article

Every article is one text file in `content/insights/`. The settings at the top of the file (between the `---` lines) control the title, web address, Google snippet and featured image. You write the article below that in plain Markdown.

## Steps

1. Copy `content/insights/_template.md` and rename it, for example `2026-11-03-dashboard-mistakes.md`. Files starting with `_` are never published, so the template stays hidden.
2. Fill in the settings at the top (see the table below).
3. Put the featured image in `public/insights/`, named after the slug, for example `public/insights/dashboard-mistakes.jpg`. Use 1600x900 pixels and JPG, so it also shows when the link is shared on LinkedIn.
4. Write the article. Each `## Heading` becomes an entry in the "On this page" list.
5. When it's ready, set `status: published` and `publishedAt:` to the date, then deploy.

## What each setting does

| Setting | Where it shows | Tips |
| --- | --- | --- |
| `title` | The headline on the page | Write it for people first. |
| `slug` | The permalink: `bhanu.digital/insights/<slug>` | Lowercase words joined by hyphens. Don't change it after publishing. |
| `dek` | The line under the headline and on Insights cards | One or two sentences. |
| `seoTitle` | Google results and the browser tab | Optional. Under 60 characters. Leave it out to reuse `title`. |
| `metaDescription` | Google results, LinkedIn and X share cards | Optional. 120 to 160 characters. Leave it out to reuse `dek`. |
| `featuredImage` | Top of the article, the Insights card, and share previews | Path under `public/`, e.g. `/insights/dashboard-mistakes.jpg`. |
| `featuredImageAlt` | Screen readers and Google Images | Describe what the image shows. |
| `category` | Filter buttons on the Insights page | Case studies, Performance marketing, SEO & search, AI tools & reviews, Analytics & measurement, Leadership & experience, What's new. |
| `tags` | Related articles and search | A few short words. |
| `status` | Whether it's live | `draft` (hidden) or `published`. |
| `publishedAt` / `updatedAt` | The date on the page and in Google | Format `2026-11-03`. |
| `videoUrl` | A "Watch the video" button | Optional YouTube link. |
| `canonicalUrl` | Tells Google where the original lives | Only if it appeared on LinkedIn or elsewhere first. |
| `noindex` | Keeps one article out of Google | Optional, `true`. |

## What the site does for you

- Writes the `<title>`, meta description, canonical link, Open Graph and X (Twitter) tags.
- Adds article structured data (author, dates, image, category) so Google understands the page.
- Adds the article to `sitemap.xml`, the RSS feed and the Sitemap page once it is published.
- Resizes and compresses the featured image for each screen size.
- Shows a warning during the build if a published article's SEO title or meta description is too long, or its image has no alt text.

If you'd rather edit articles in a visual editor than in text files, we can add a simple CMS later. The settings would stay the same.

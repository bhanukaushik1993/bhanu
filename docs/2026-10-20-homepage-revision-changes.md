
## Fifth round

- Proof numbers replaced with Bhanu's revised four: 95+ team led today, ₹50Cr+ ad spend managed, 16M visitors to mba.com, Rank Math 300K+ users in its first year (now the No. 1 SEO plugin). All still marked `approvedForPublic: false` with notes in src/content/metrics.ts.
- Hidden GrowthTrack case study updated from 80+ to 95+ team.
- Insights teaser removed from the homepage to shorten it (Bhanu's call). The Insights page, header link and menu link stay. The component (src/components/home/InsightsTeaser.tsx) is kept unused so it can come back later. Ways to work is now section 06 on the homepage.

## Sixth round: "Connect with me" lead form

- "Start a conversation" is now "Connect with me" (header button, menu, brand wall tile). Every contact CTA on the site opens one shared lead form in a pop-up (src/components/contact/ConnectDialog.tsx, mounted in layout.tsx). Without JavaScript the same links go to /contact#connect.
- Form fields (src/components/contact/LeadForm.tsx): name, work email, company (optional), phone or WhatsApp (optional), what it's about (dropdown), message. A hidden honeypot field drops spam bots. The page and a subject line are added to each submission.
- The contact page is now "Let's connect." with the same form inline, plus LinkedIn.
- Submissions are not sent anywhere yet. Set `endpoint` (and any `hiddenFields`, e.g. a Web3Forms access_key) in src/content/lead-form.ts. Until then the form shows a "Preview only, nothing was sent" note after submitting.

## Seventh round: leads saved to Supabase

- New `leads` table in Bhanu's Supabase project "Website Project" (SQL in supabase/migrations/2026-10-20-create-leads-table.sql). Columns: name, email, company, phone, reason, message, page, source, plus created_at, status (new / contacted / qualified / closed / spam) and notes for Bhanu's own follow-up.
- Row level security is on. The website's publishable key can only insert; it cannot read, edit or delete leads (checked by running as the anon role). Leads are read in the Supabase dashboard under Table Editor > leads.
- The form posts straight to Supabase's REST API (config in src/content/lead-form.ts). The preview page also tries to save; if the preview sandbox blocks the request it says nothing was saved.

## Eighth round

- Insights article pages are now on white with one centred reading column (44rem), larger body text (19px, 1.8 line height), the author and share links in one row under the title, and the "On this page" list in a slim side rail on wide screens (a fold-out on smaller ones). The header keeps its dark bar on article pages so it stays visible on white.
- Selected work removed from the homepage to shorten it (Bhanu's call). The Work page and case studies are unchanged. Homepage section numbers now run 01 to 05.
- Lead form thank-you now says "Thank you. I'll get back to you within 24 hours."

## Ninth round

- Work section hidden (Bhanu's call): `showWork = false` in src/content/site.ts removes it from the menu and sitemap and turns /work pages into 404s. Nothing was deleted; set it to true to bring Work back. The hero now offers "Connect with me" and "More about me"; the About page and 404 page buttons no longer point to Work.
- Insights articles now support SEO settings in their front matter: seoTitle, metaDescription, featuredImage, featuredImageAlt, updatedAt, canonicalUrl and noindex, alongside title, slug (the permalink) and dek. Featured images show at the top of the article, on Insights cards and in LinkedIn/X share previews, and feed the article structured data. Guide: docs/2026-10-20-how-to-publish-an-insight.md. Blank starter: content/insights/_template.md (never published).
- Sample article now has a cover image (public/insights/sample-article.jpg) and filled-in SEO fields as an example.
- New human-readable Sitemap page at /site-map, linked in the footer. It lists every page and article, plus links to sitemap.xml and the RSS feed.

# Publication review — owner approvals needed before launch

Everything below is currently **visible on the preview site** unless marked *hidden*. Nothing has `approvedForPublic: true` yet. Tick an item, then set `approvedForPublic: true` in the data file (or `showOnSite: false` to hide it).

Source note: the resume PDF named in the brief (`Bhanu-Resume(1).pdf`) was **not supplied**. All career facts and figures come from the text of the build brief and are labelled internally `source: supplied resume; public approval required`.

## 1. Homepage proof metrics (`src/content/metrics.ts`)

| ✓ | Figure | Shown with context | Check |
|---|---|---|---|
| ☐ | 80+ cross-functional team members led | GrowthTrack · current role | Current employer permission |
| ☐ | ₹50Cr+ performance budgets across 20+ clients | GrowthTrack · current role | Current employer + client confidentiality |
| ☐ | $0.5M incremental revenue from paid media | GMAC | Definition, period, GMAC permission; not "audited" or solely yours |
| ☐ | 180K→300K monthly organic visitors to mba.com | GMAC · team result I contributed to | GMAC permission to publish traffic figures |

## 2. Case studies (`src/content/case-studies.ts`)

Visible:

- ☐ **GMAC — organic growth & two migrations.** Names thembatour.com, nmat.org, mba.com; 180K→300K; 10,000+ pages; 2,000+ URLs. The "Choices & execution" bullets (URL mapping, redirects, monitoring, prioritisation) were **inferred** from the resume lines: confirm or rewrite.
- ☐ **GMAC — measurement for executive leadership.** 50+ BI dashboards; reporting from weeks to 1–2 days. Execution bullets inferred: confirm.
- ☐ **BML Munjal University — repositioning & growth.** 25% YoY applications (contributed to), 30% traffic across 200+ pages, migration in admissions season, 50% NPS improvement (contributed to). Check the university's data and creative permissions.
- ☐ In all three, the **"What I took from it"** lines were drafted during the build. Rewrite in your own words or delete.

Hidden drafts (need detail before they can go live):

- *GMAC paid media* ($0.5M, 22% lower CAC)
- *MyThemeShop affiliate growth* (500→2,000+ affiliates, $224K, $90K Black Friday +35%, organic +50% to 50K/month)
- *GrowthTrack operations* (current employer; 80+ team, ₹50Cr+, 90% retention, company revenue +50%)

## 3. Brand experience (`src/content/brands.ts`)

- ☐ **In-house (visible, text only, no logos):** GrowthTrack Info Tech, Graduate Management Admission Council, BML Munjal University, MyThemeShop, Wipro.
- ☐ **Agency-side (all hidden):** BITS, VIT, SRM, Manipal University, Apollo Hospitals, Shiv Nadar University, Graphic Era University, Amity University, Virohan, Emversity, Nirma University, Goa Institute of Management, FIIB, Sharda University, MIT WPU Goa, Anant National University, Doon Business School, O.P. Jindal Global University, Vidyashilp University. For each: did you personally support it through an agency role, and does your agency agreement allow naming it?
- ☐ Logos: none used. Only add one with written permission (`logoAllowed`, `usesLogo`, `logoPath`).
- The disclosure text appears beside the brand list, on /work, on each case study and in the footer. It is a transparency measure, not a substitute for checking contracts.

## 4. Career timeline (`src/content/career.ts`)

- ☐ Dates and titles match your latest resume (brief says GrowthTrack from April 2026; GMAC to December 2025).
- ☐ The one-line summaries for each role were written during the build from the brief. Confirm wording.

## 5. Photos (`src/content/photos.ts`)

| ✓ | Photo | Where | Check |
|---|---|---|---|
| ☐ | Portrait (IMG_2323) | Hero, About, social share image | Photographer credit if needed |
| ☐ | GMAT stage talk (PHOTO-2023-02-09-14-16-43 2) | Homepage About, About gallery | Caption "Presenting a GMAT information session, February 2023": date taken from file name; confirm event |
| ☐ | Meta event (058e09bd…) | About gallery | Caption "At a Meta event." Not a claim of partnership; add event name if you want |
| ☐ | Inner Circle meet | About gallery | **Other identifiable people: get consent** or hide |
| — | GMAC SEO plaque (IMG_7148) | *hidden* | Confirm award context before showing |
| — | Auditorium group, team outside venue | *hidden* | Consent from everyone pictured |
| — | Not used at all | — | AI-generated stage image (not documentary), IIM Bangalore shots (could imply affiliation), selfies IMG_9990–9992, podium IMG_0508, lawn group photo, team selfie (IMG_6074), certificate handover (IMG_3649), WhatsApp café photo |

## 6. Other copy written during the build

- ☐ About page narrative and hero intro ("Technical roots, commercial focus.")
- ☐ Principles (5) and their one-line explanations: principles, not quotations
- ☐ "Ways to work together" offers (`pathways.ts`): set `available: false` for anything you don't offer
- ☐ Insights: five article titles are shown as **"In progress"** (no dates, not links). Turn off with `insightsConfig.showUpcomingTitles = false`.
- ☐ Hero strip line "In digital marketing since 2016" — based on MyThemeShop start, August 2016

## 7. Not configured (nothing pretends to work)

- No email address, contact form, analytics, cookies or newsletter. LinkedIn is the contact path.
- No public resume download (add an approved PDF to enable).
- No third-party images, video or stock footage, so no ASSET_CREDITS file is needed. Fonts are self-hosted under the SIL Open Font License.

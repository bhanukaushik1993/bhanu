# Design rationale

**Thesis:** cinematic on the surface, commercially credible underneath.

**From the references (principles only, nothing copied).** The Lando Norris site informs the pacing: a full-bleed, type-led opening, oversized display type, a scroll-linked moving type band, and distinct chapters. Dan Martell's site informs the conversion logic: a direct positioning line, proof early, and separate routes for two audiences. Neither site's layouts, wording, motifs or assets are reused.

**Type.** Instrument Serif for display: condensed and editorial, so the headline can be very large without crowding, with a true italic used for emphasis ("measurable", "result", "work"). Inter for body and UI for readability. Two families, three font files, self-hosted.

**Colour.** Ink and warm paper alternate by section to give rhythm and quiet transitions. Signal-lime is the single high-energy accent (CTAs, emphasis, data points); cobalt appears only inside graphics. Body text on paper is #111318 or #4B4F58 (7:1+), on ink #F4F1EA or #A8ACB7 (8:1+).

**Hero.** One static H1 that is in the DOM and painted from the first frame. A lime-edged wipe reveals each line; discipline names cycle beneath it with a 01/04 counter; a drawn growth line runs behind the portrait. On mobile the portrait becomes a full-bleed backdrop with the face kept clear above the text.

**Proof without overclaiming.** Metrics sit in their own strip, each with the role it belongs to. Case-study covers are abstract SVG compositions rather than dashboards, so nothing confidential or invented is implied.

**Performance choices.** No animation library: CSS keyframes and scroll-driven animations do the work at zero JS cost. Only the header is a client component on most pages. Images are pre-sized and served as AVIF/WebP; only the hero portrait is prioritised.

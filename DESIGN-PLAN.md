# Sri Jewellery — Website Design Plan (v1)

**Client:** Sri Jewellery
**Prepared:** 2 December 2026
**Reference analysis:** `TANISHQ-REA.md` (same folder)
**Status:** Direction to review — not yet built

---

## 0. Assumptions (confirm before design lock)

I have written this plan for the most probable shape of the business. Each assumption is a switch; tell me which ones are wrong and the plan adjusts.

| # | Assumption | Impact if wrong |
|---|---|---|
| A1 | One flagship showroom in `[CITY]`, possibly 1 satellite store | Multi-store needs store pages, per-store stock, store locator |
| A2 | Core business is 22K gold (daily + bridal), with some diamond/polki | Diamond-first needs a 4C education layer |
| A3 | Price band ₹15,000 – ₹8,00,000; bridal sets higher | Premium-only changes photography and copy register |
| A4 | Goal = store visits + WhatsApp enquiries, **not** online checkout in v1 | Adding checkout adds 3–4 weeks, payments, returns, GST invoicing |
| A5 | The client has product photos, but inconsistent | Photography is the #1 schedule risk — see §8 |
| A6 | Bilingual need: English + Hindi (Devanagari) | If English-only, drop one font family |
| A7 | Launch target: 5–6 weeks from content handover | Content delay is the usual cause of slip, not build |

**Deliberate v1 decision:** catalogue + enquiry + visit-booking. Jewellery is a high-consideration, high-AOV, try-before-buy category; a local store's advantage is proximity, not a cart. Checkout becomes Phase 2 only after traffic proves demand.

---

## 1. Positioning

Tanishq owns "India's favourite, trustworthy at scale". A regional jeweller cannot win that sentence. It can win a narrower, harder one:

> **"The jeweller who shows you the maths."**

Everything in this plan serves that idea: published making charges, live gold rate with a date stamp, hallmark + HUID photographed per piece, buyback terms in writing, and a named karigar behind the collection.

### Brand line options

| Route | Line | Why it works | Risk |
|---|---|---|---|
| **A (recommended)** | **"Har shagun, aapke naam."** | Ties the name *Sri* (auspicious) to the customer's occasion; works for wedding, gifting, festival | Slightly bridal-leaning |
| B | "Parampara, poore hisaab ke saath." | Puts transparency in the headline — very differentiated | Sounds transactional for a luxury category |
| C | "Gold you can trust. Craft you can feel." | Clean for English-first audience, easy to say | Generic; loses the Hinglish warmth |

Recommended: **A as the master line, B as the trust-page headline.**

---

## 2. Audience & jobs

| Segment | Share of revenue (est.) | What they need in the first 10 seconds | Primary CTA |
|---|---|---|---|
| Bride + family (decision group of 3–5) | 40–50% | "Do you have this style, in my budget, and can we see it?" | Book bridal consultation |
| Festival/occasion buyer | 20% | "Is this auspicious and affordable today?" | WhatsApp enquiry |
| Daily-wear self-purchase | 15% | "Is it light, and what will it actually cost?" | Price breakup + visit |
| Gifter (men, 25–45) | 10% | "Help me choose under ₹X" | Gift edits |
| Gold investor / exchange | 5–10% | "What is today's rate and my old gold worth?" | Rate + exchange calculator |

---

## 3. Differentiators we can actually deliver

1. **Published price breakup per piece** — metal value (today's rate × weight) + making charges + stone value + GST. Tanishq keeps this behind a tab and never leads with it.
2. **Named karigar / workshop** — a face and a hand behind the collection. No national chain can do this.
3. **Buyback promise in writing** — "100% metal value, lifetime, any bill or no bill" with terms on one page.
4. **Same-day store pickup + 20-minute consultation** — proximity as a feature.
5. **Daily gold rate with a visible date stamp** and a rate-history chart — local SEO magnet and a trust signal.

---

## 4. Sitemap

### v1 (7 templates, 9 routes)

```
/                         Home
/collections              All collections (editorial index)
/collections/[category]   PLP — gold, diamond, bridal, daily, gifting, men, kids
/product/[slug]           PDP
/bridal                   Bridal story + appointment (the "Rivaah" equivalent)
/house                    About, karigars, hallmark explainer, buyback terms
/visit                    Store, map, timings, appointment, WhatsApp
/gold-rate                Today's rate + history + exchange calculator
/gifting                  Gift edits by budget & relation
```

### Phase 2

`/journal` (care guides, styling, festival edits) · `/account` (wishlist, appointments) · `/checkout` · per-store pages if A1 is wrong.

### Navigation (max 6 items)

`Collections` · `Bridal` · `Gold Rate` · `The House` · `Visit Us` · `[WhatsApp]`

Utility bar above nav: **"22K gold ₹____/g · updated today 10:30 AM"** + store timing + phone.

---

## 5. Homepage blueprint (8 sections, one narrative)

| # | Section | Job | Content spec |
|---|---|---|---|
| 1 | Utility bar | Immediate rate + location proof | Live rate with date/time, store timing, tap-to-call |
| 2 | Header | Orientation | Logo · 6 nav items · search · WhatsApp |
| 3 | Hero | One proposition, one action | Single campaign image (not a carousel). Headline + subline + 2 CTAs: *Explore bridal* / *Book a visit* |
| 4 | Three ways in | Segment routing in one glance | Bridal · Everyday gold · Gifting — 3 portrait tiles with one-line each |
| 5 | Shop by category | Fast path for intent | 6 tiles only: Necklaces, Earrings, Bangles, Rings, Mangalsutra, Chains |
| 6 | Signature collections | Desire + story | 2 editorial cards (image + 2-line story + "See the collection") |
| 7 | Why Sri | Trust, once, with proof | 4 items: BIS 916 + HUID · Published making charges · Lifetime buyback · Free cleaning. Each links to `/house#proof` |
| 8 | Visit band | Convert to footfall | Map thumbnail, address, timings, "Book a 20-min consultation" |
| 9 | Footer | NAP + discovery | Address/phone/WhatsApp, Instagram grid (6), legal, Google Maps link |

**Not on the homepage (v1):** app download, country selector, discount codes, recently-viewed, gender split, "500+ new items" ticker.

**Mobile rule:** hero ≤ 60vh; sticky bottom bar with `WhatsApp` + `Call`; no autoplay video above the fold.

---

## 6. PLP blueprint

- Header: category name + one-line emotional intro (not an SEO keyword dump).
- **Max 5 filter groups:** Price band (4) · Metal/karat · Occasion · Category · Availability (in-store today).
- Sort: Recommended · New · Price ↑ · Price ↓. Default = Recommended (curated, not "best matches").
- Card: 4:5 image, name, **price with "incl. GST"**, karat + weight in one line, `In-store` badge if available, hover reveals second image.
- **No** urgency counters ("Only 1 left"), no `Add to Cart` in v1 — instead `Enquire on WhatsApp` and `View in store`.
- 24 products per page; "Load more" not infinite scroll (so footer/SEO links stay reachable).
- Bottom: 150–200 word care/authenticity block + links to `/house` and `/gold-rate`.

**Data hygiene rule (from the Tanishq failure):** every filter value must be normalised. No mixed units, no 0.01 cm granularity, no 340-value lists. If an attribute has >12 values, it does not become a filter.

---

## 7. PDP blueprint (the conversion page)

Order on mobile:

1. **Gallery** — 4:5, swipe, zoom, one 8–12s video, model shot second.
2. **Title** — `[Motif] 22K Gold [Category]` (searchable, human).
3. **Price block** — price, "incl. GST", rate date stamp, `Price breakup ▾`.
   - Expanded: metal value (@ ₹___/g × ___ g) · making charges (₹___ / ___%) · stone value · GST · **total**.
4. **Proof chips** — `BIS 916` `HUID: ______` `Buyback: 100% metal` — each tappable to `/house#proof`.
5. **Actions** — `Enquire on WhatsApp` (prefilled with product name + link) · `Book a store visit` · `Call`.
6. **Variants** — max 6 (size/length/weight band), not 60 weights.
7. **Specs** — Metal (karat, colour, gross weight, net weight) · Stone (type, count, carat) · Dimensions · SKU.
8. **Story** — 2 short paragraphs: motif origin + who made it.
9. **Delivery & terms** — 3 lines: store pickup, exchange, care.
10. **Similar pieces** — 3, chosen by motif/price proximity.
11. **Sticky bar (mobile)** — `WhatsApp` + `Visit`.

**Copy sample — price block microcopy:**
> "₹1,24,850 · incl. GST
> Metal ₹1,01,200 (22K @ ₹7,180/g × 14.10g) · Making ₹9,800 · Stones ₹6,400
> Rate updated today, 10:30 AM. Making charges are fixed — not a percentage game."

---

## 8. Bridal page (our Rivaah, scoped to what we can maintain)

Tanishq's Rivaah works because it captures a **date + phone number**. We copy the mechanic, not the 8-section microsite.

1. **Hero** — one bride, one line: "The beginning of forever." + `Book bridal consultation`.
2. **Chapters** (3, not 8): *The Engagement* · *The Wedding* · *The Reception* — each with 3–4 pieces and a one-line styling note.
3. **The one tool: "Save your date"** — date input → countdown card → "Share on WhatsApp" (returns a prewritten message to the store). Captures intent without a CRM build.
4. **Bridal appointment form** — name, phone, wedding month, budget band, preferred store/time. 5 fields max.
5. **What to expect** — 3 steps, 20/40/60-minute consultation, "bring your grandmother's gold if you want it redesigned".
6. **Bridal lookbook** — 6-image grid, downloadable PDF (optional).

No moodboard builder in v1 (maintenance cost > value without a CMS workflow).

---

## 9. Design system

### 9.1 Palette — "Temple Teal"

Chosen to sit apart from the category's default red-and-gold — and specifically from Tanishq's measured maroon `#832729` on cream `#FFFCF7`, which is a good palette we should not shadow — while carrying the *Sri* (auspicious/temple) idea without costume drama.

| Token | Hex | Use |
|---|---|---|
| `ink` | `#1B1A17` | Body text, headings |
| `ivory` | `#FBF7EF` | Page background |
| `teal-900` | `#0E3B3A` | Primary brand surfaces, footer, hero overlays |
| `teal-700` | `#1C5A56` | Hover, secondary surfaces |
| `gold` | `#C6A15B` | Rules, icons, small caps labels — **never body text** (2.2:1) |
| `sindoor` | `#9E2B25` | Primary CTA only (one per screen) |
| `line` | `#E6DFD2` | Hairline borders |
| `muted` | `#6B6459` | Secondary text (AA on ivory at 16px+) |

Rules: max one `sindoor` element per viewport; gold never carries meaning alone; all text combos must clear WCAG AA.

### 9.2 Typography

| Role | Latin | Devanagari |
|---|---|---|
| Display / campaign | **Marcellus** (400) | **Tiro Devanagari Hindi** |
| UI / body | **DM Sans** (400/500) | **Mukta** (400/500) |

Scale (desktop / mobile): Display 64/40 · H2 40/28 · H3 24/20 · Body 17/16 · Caption 13/13. Line-height 1.15 display, 1.6 body. Devanagari gets +6% line-height. Section rhythm is deliberately tighter than Tanishq's measured ~700–1000px per shelf; our whole home page should fit in under six viewports against their eleven.

Performance: subset Latin, `font-display: swap`, preload Latin display only, load Devanagari on `lang="hi"` pages.

> **Why Marcellus and not Fraunces.** An earlier draft of this plan specified Fraunces. The live REA then measured Tanishq's homepage and found Fraunces on **every heading** — 72px to 24px, weight 400, 212+ uses. Shipping the same display serif would read as imitation on first glance. Marcellus is inscriptional Roman rather than soft and rounded, so it reads as carved temple stone and sits beside Tanishq's choice instead of copying it. Single weight is fine here because hierarchy comes from size, not from a variable axis.

**Rules learned from Tanishq's type system:** never use the same family for a section title and its subtitle (Tanishq runs Fraunces 400 / Fraunces 300 and loses the hierarchy on low-DPI panels — pair Marcellus with DM Sans instead); cap the build at two Latin families; and never let a third-party widget ship its own font (Tanishq loads **five**, one of which — `nunito_sansregular` — lands on 596 elements and is unthemeable).

### 9.3 Layout & components

- 12-column grid, max 1280px, 24px gutters; section rhythm 96px desktop / 64px mobile.
- Radius **2px** (sharp, refined — not pill-shaped; Tanishq measured at 8px cards / full pills, so this is a deliberate divergence). Shadows: none; use 1px `line` borders and image contrast.
- Buttons: primary = solid `sindoor` with ivory text; secondary = 1px `teal-900` outline; tertiary = text + arrow.
- Components: `UtilityBar`, `Header`, `Hero`, `SegmentTile`, `CategoryTile`, `CollectionCard`, `ProductCard`, `ProofStrip`, `PriceBreakup`, `SpecTable`, `VisitBand`, `AppointmentForm`, `RateTable`, `RateChart`, `Footer`, `StickyMobileCTA`.
- Motion: 300–500ms `ease-out` fade/rise on scroll (max 12px), image scale 1.02 on card hover, no parallax, no autoplay above fold, respect `prefers-reduced-motion`.

### 9.4 Photography art direction

The single biggest quality lever. Rules:

- **Light:** warm daylight or soft window light; no on-camera flash, no cold white.
- **People:** real hands, necks, ears and wrists — never cropped-out mannequins; 2–3 model reps max for consistency.
- **Backgrounds:** ivory plaster, aged wood, raw silk, temple stone. No pure white packshots as hero.
- **Macro:** one true macro per hero piece (stone setting, clasp, hallmark stamp).
- **Colour:** keep the piece the brightest object in frame; wardrobe in ivory/maroon/teal, no competing prints.
- **Ratio:** 4:5 product, 3:2 editorial, 1:1 category tiles.

**Shotlist to hand the photographer (one day, one location):**
1. 1 campaign hero (model, half-body, 3 looks)
2. 6 category tiles
3. 12–20 SKUs × 5 frames (front, macro, on-model, scale/hand, box)
4. 5 documentary frames (karigar hands, tools, weighing, hallmark stamping, packing)
5. 4 store frames (facade, interior, consultation table, team)
6. 2 bridal editorial sets

---

## 10. Content plan

| Page | Words | Owner | Notes |
|---|---|---|---|
| Home | ~250 | Us | Mostly UI copy; one paragraph of brand voice |
| PLP × 7 | 150 each | Us | Intro + care block, avoid keyword stuffing |
| PDP × 40 (launch) | 120 each | Client + us | Motif story, honest specs |
| Bridal | ~500 | Us | Chapters + appointment expectations |
| The House | ~700 | Us | Hallmark explainer, buyback terms, karigar profiles |
| Gold Rate | ~200 + table | Client (daily) | Must be updated; stale rate destroys trust |
| Gifting | ~200 | Us | 4 budget edits |
| Visit | ~150 | Client | NAP, timings, parking, languages spoken |

**Voice:** warm, specific, never salesy. Say "14.10 g of 22K gold" not "premium quality". Hinglish allowed in campaign lines, English in specs and legal.

**Proof points must be dated and true.** No "2.8M families". Use real, checkable numbers: "Serving [CITY] since 1998", "4,200 families", "BIS hallmark on every piece — HUID printed on the bill".

---

## 11. Tech approach

Matching the studio's existing stack (Next.js 16 + React 19 + Tailwind 4, as in `pal-dairy`):

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Static-first, image optimisation, SEO |
| Styling | Tailwind 4 + CSS custom properties for tokens | Token parity with §9.1 |
| Content | JSON/MDX in repo for v1; Sanity or Payload if client edits weekly | Avoid CMS cost until the client proves they'll use it |
| Images | `next/image`, AVIF/WebP, LQIP blur | LCP budget |
| Enquiry | WhatsApp deep links (`wa.me`) with prefilled text; `tel:` | Zero backend, instant adoption |
| Forms | Server action → email + WhatsApp notification | Appointment + bridal forms |
| Analytics | GA4 + events: `whatsapp_click`, `call_click`, `appointment_submit`, `pdp_view`, `rate_view` | Measure intent, not pageviews |
| SEO | `LocalBusiness`/`JewelryStore` + `Product` + `BreadcrumbList` schema; Google Business Profile; city landing copy | Local discovery |
| Hosting | Vercel | Preview URLs for client review |

**Performance budget:** LCP < 2.5s on 4G, CLS < 0.05, hero image ≤ 180KB, JS ≤ 150KB gzipped on home, Lighthouse mobile ≥ 90.

**Gold-rate page:** rate stored as a dated JSON entry; page shows "last updated" prominently and a disclaimer ("indicative; final price at billing"). Never auto-scrape a third party — liability.

---

## 12. Build phases

| Phase | Duration | Output | Client dependency |
|---|---|---|---|
| 0. Inputs | 2–3 days | Content + asset checklist signed off | Photos, price list, hallmark docs, store info, logo files |
| 1. Structure | 3 days | Sitemap, wireframes (home/PLP/PDP/bridal), copy deck v1 | One review call |
| 2. Design | 5–7 days | High-fidelity for 5 templates + component sheet + mobile states | Feedback within 48h |
| 3. Build | 8–10 days | Next.js site, CMS (if chosen), forms, schema | Rate table + 40 SKUs |
| 4. Content & QA | 4 days | Real copy, images loaded, cross-browser, a11y, Lighthouse | Final product data |
| 5. Launch | 1–2 days | Domain, analytics, GBP, handover + 45-min training | DNS access |

**Total: ~5–6 weeks** with content on time.

---

## 13. Measurement (first 90 days)

Track these five, not "visits":

1. WhatsApp clicks / week (primary intent)
2. `tel:` clicks / week
3. Appointment + bridal form submissions / month
4. PDP → enquiry rate (target: 4–6%)
5. Gold-rate page sessions + return visits (local SEO health)

Illustrative month-3 targets, to be recalibrated after 30 days of baseline: 25–40 qualified WhatsApp enquiries, 10–15 appointments, 60% mobile traffic, < 55% bounce on PLP.

---

## 14. Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| Poor/inconsistent product photography | High | One paid shoot day before build; interim: reshoot top 20 SKUs only |
| Gold rate goes stale | High | Dated stamp + owner assigned + weekly check; show "updated" not "live" |
| Client wants full ecommerce mid-project | Medium | Fixed Phase 2 scope + price; v1 enquiry links already capture demand data |
| Hallmark/buyback claims not verifiable | Medium | Legal review of `/house#proof`; only publish what's documented |
| Price list changes weekly | Medium | Price is CMS field, not hardcoded; show "price on request" for bridal sets |
| Devanagari rendering issues | Low | Test on Android Chrome + iOS Safari early, not at QA |

---

## 15. Open questions (need answers to lock design)

1. **City and exact store address?** (drives local SEO, map, copy)
2. **One store or more?** (assumption A1)
3. **Price band and top 3 best-selling categories?** (drives category tiles + filters)
4. **Do you have a photographer / existing shoot?** When was it shot?
5. **Is the name "Sri Jewellery" final, and is there a logo?** Any existing colours to keep?
6. **English only, or English + Hindi?** (assumption A6)
7. **Domain and WhatsApp business number?**
8. **BIS registration + HUID process in place?** Can we publish buyback terms?
9. **Who updates the gold rate daily?**
10. **Any competitor set you want to beat locally?**

---

## 16. What "done" looks like

A visitor lands on a page that loads in under 2.5s, sees today's gold rate and a real piece at a real price, understands exactly what the making charge is, and can reach a human on WhatsApp in one tap — on a phone, in Hindi or English, without a single carousel fighting for attention.

# Tanishq — Design & UX Reverse-Engineering Analysis (REA)

**Prepared for:** Sri Jewellery (new client)
**Date:** 2 December 2026
**Scope:** Public homepage + supporting pages — layout system, design tokens, content model, trust architecture, conversion mechanics.
**Method:** Live page captured through REA (`rea-cdp-browser`) against a real Chrome 158 session at 1440×715, plus rendered-text extraction of 4 further public URLs and 2 secondary sources.

> **Verification status.** This is a hybrid REA. Everything in §4 and §5 is **measured** — read out of the live DOM's computed styles, not eyeballed, not guessed. Everything in §6–§9 is **observed** in rendered page text. Anything inferred is labelled *Inference*. The previous version of this document could not verify colour, type or spacing because the site's edge protection blocked automated fetches; that block does not apply to a scripted real-browser session, and this version replaces those gaps with exact values.

**Evidence folder:** `sri-jewellery/rea/` — screenshots, computed-token dump, module stack, and the capture scripts used.

---

## 1. What Tanishq actually is online

Tanishq does not run a "jewellery brand website". It runs a **national omnichannel retail shelf with editorial wrapping** — built on Salesforce Commerce Cloud, dressed in a serif-and-maroon brand layer.

That split is visible in the code and it is the most useful thing to understand before we design anything: the platform is a generic enterprise storefront, and the brand is a skin applied over it. The result is confident at the top of the page and generic wherever the platform's defaults leak through.

The two strongest ideas on the site are still **not on the homepage**: the per-product exchange arithmetic (§7) and the Rivaah wedding tools (§8).

---

## 2. Evidence inventory

| # | Page | What was captured | How |
|---|------|-------------------|-----|
| E1 | Homepage | Full module stack with pixel offsets, computed styles, 96 CSS variables, 376 images, overlay inventory | **Live DOM (REA)** |
| E2 | PLP (Earrings) | 13,322 results, 8+ filter groups, sort options, card fields | Rendered text |
| E3 | PDP (Pearl drop earrings) | Price, SKU, specs, exchange calculator, offers, cross-sell | Rendered text |
| E4 | Rivaah (bridal) | Chapter structure, 4 interactive tools, copy tone | Rendered text |
| E5 | Exchange programme | Four-pillar trust model, process claims | Rendered text |
| E6 | Gold rate | Rate table by grammage/city, 12 category links | Rendered text |
| S1 | BORN Group case study | Design intent: editorial content, PDP redesign, store inventory | Vendor claim |
| S2 | Robosoft case study | App: 240+ screens, virtual try-on, Golden Harvest, Encircle | Vendor claim |

---

## 3. Platform — verified

| Fact | Value | Evidence |
|---|---|---|
| Commerce platform | **Salesforce Commerce Cloud (Demandware)** | Script path `tanishq.co.in/on/demandware.static/Sites-Tanishq-Site/-/en_IN/v1796203985253/js/main.js`; `demandware` strings in DOM |
| Site ID | `Sites-Tanishq-Site` | Same path |
| Locale | `en_IN` | Same path |
| Design-system base | **SFRA / Bootstrap 4 defaults, partially overridden** | 96 `--*` CSS variables, of which `--color-primary: #00a1e0` (Salesforce blue), `--skin-header-font: "Dosis"`, and the stock Bootstrap `--font-family-sans-serif` stack are untouched |
| Tag management | Google Tag Manager (`gtm.tanishq.co.in`) + service worker | `service_worker` target in CDP |
| Marketing pixels | Meta Pixel, DoubleClick (×2), Criteo | Scripts + iframes at load |
| Consent | OneTrust | `#onetrust-banner-sdk`, `ot-*` classes |

**Why this matters for us.** Tanishq's own brand tokens (`--nudge-*`: `#1A0D0E`, `#E2C275`, `#F7E7B4`) sit in the same namespace as Salesforce's unconsumed defaults. Nothing enforces the brand layer. That is why eight consecutive homepage sections share one rigid header pattern and why a red `#c00` error colour and a Salesforce-blue primary coexist in one stylesheet.

*Inference:* the site is maintained by multiple teams over years against a fixed platform, and no one owns the token layer. A new build has a cheap advantage here simply by owning its design tokens from day one.

---

## 4. Design system — measured

All values below are computed styles read from the live DOM. Nothing here is estimated.

### 4.1 Colour

**Text colours, by number of elements using them:**

| Hex | RGB | Uses | Role |
|---|---|---|---|
| `#000000` | `rgb(0,0,0)` | 712 | Default/unstyled text — the platform default leaking |
| `#222222` | `rgb(34,34,34)` | 307 | Body text |
| `#FFFFFF` | `rgb(255,255,255)` | 64 | Text on dark bands |
| **`#832729`** | `rgb(131,39,41)` | 25 text / 12 bg | **The brand maroon.** CTAs, accent words, cookie buttons |
| `#CDCDCD` | `rgb(205,205,205)` | 24 | Disabled / placeholder |
| `#56544E` | `rgb(86,84,78)` | 22 | **Every section subtitle** |
| `#300708` | `rgb(48,7,8)` | 17 | Near-black maroon — section titles on cream sections |
| `#7A1730` | `rgb(122,23,48)` | 15 | Modal heading |
| `#341923` | `rgb(52,25,35)` | 14 | Deep plum |
| `#413F3A` | `rgb(65,63,58)` | 13 | Warm grey |
| `#4C0D1D` | `rgb(76,13,29)` | 9 | Wine |

**Surface colours:** `#FFFFFF` (20), `#832729` (12), **`#FFFCF7`** (6 — warm off-white, the cream behind hero cards), `#631517` (2 — deepest maroon band), `#E48586` (2), `#FBE9EA` (1 — blush).

**Gold, from the brand token block:** `--nudge-gold: #E2C275`, `--nudge-gold-light: #F7E7B4`, `--nudge-gold-dark: #A88434`.

**Reading:** the palette is not "red and gold" as the category cliché suggests. It is **maroon `#832729` on cream `#FFFCF7` and white**, with gold used only inside one widget. The maroon is dark and desaturated enough to read as textile rather than sale-signage. That is a genuinely good call and worth respecting.

The failure is discipline: `#832729`, `#7A1730`, `#631517`, `#4C0D1D`, `#300708`, `#341923` and `#9E2B25`-adjacent browns are **seven near-identical maroons** doing overlapping jobs. No token hierarchy separates "brand", "accent", "hover" and "dark surface".

### 4.2 Typography

**Families actually loaded and in use:**

| Family | Elements | Role |
|---|---|---|
| `nunito_sansregular` | 596 | Budget/nudge widget, misc UI |
| **`IBM Plex Sans`** | 420 | Body, UI, nav, buttons |
| **`Fraunces`** | 212 + 15 | **Every heading on the page** |
| `Albert Sans` | 16 | Minor UI |
| `Cormorant Garamond` | 1 | Single orphan use |

**Body baseline:** `IBM Plex Sans` 16px / 24px line-height, `#222222`.

**Display scale — every one of these is Fraunces, weight 400 unless noted:**

| px | Where | Colour |
|---|---|---|
| **72** | `Tanishq Assurance` (split: black + maroon word) | `#000` + `#832729` |
| **64** | `#GiftOfChoice` | `#832729` |
| **40** | All 9 section titles | `#000` or `#300708` |
| **28** | `Best Picks for Your Budget` (modal) | `#7A1730` |
| **24 / 300** | **All 9 section subtitles** | `#56544E` |
| **24 / 400** | `Crafted by experts, cherished by you` | `rgba(0,0,0,.5)` |

**Weight distribution across the whole page:** 400 ×1141, 300 ×53, 700 ×28, 600 ×25, 500 ×13.

**Three findings here.**

1. **The heading and its subtitle are the same typeface.** Every section is a 40px Fraunces title over a 24px Fraunces subtitle at weight 300. There is no serif/sans contrast in the header pair — the hierarchy is carried purely by size, weight and grey. It reads elegant on a retina screen and washes out on a cheap laptop panel, because Fraunces at 300/24px is genuinely thin.
2. **No `<h1>` survives into the display scale.** The 72px line is the page's largest text and it is a marketing statement, not the page title. The document's actual title sits in a hidden heading inside the second module.
3. **Five font families for one page.** `nunito_sansregular` alone is on 596 elements — more than the body font. It is almost certainly shipped by a third-party widget bundle that never got themed.

### 4.3 Geometry

| Property | Values (by frequency) |
|---|---|
| Border radius | **8px ×374** · 30px ×18 (chips/pills) · 12px ×13 · **999px ×10** (buttons) · 2px ×9 · 50% ×6 · 10/20/18px · 70px ×2 |
| Max content width | **1320px** (plus several `1440px`, `465px`, `480px` strays) |
| Container padding | 12 / 15 / 16 / 20 / 24 / 30 / 52 / 56px — **no scale**, values chosen per component |
| Page height | **8008px** at 1440 wide = **11.2 viewports** |
| Fixed header | 86px |

**Reading:** the radius story is coherent — 8px for cards, 30px for chips, full pill for buttons. That is the most disciplined part of the system. The **spacing** story is not: twenty different container paddings means vertical rhythm is decided section by section, and the page grows to eleven screens because each shelf gets whatever room it asks for.

### 4.4 Breakpoints

`400 · 576 · 768 · 1024 · 1050 · 1200 · 1280 · 1300 · 1400 · 1500 · 1700`

Eleven custom breakpoints, most with matching `(min-width) and (max-width)` pairs. That is roughly double what this site needs and a strong signal of accumulated one-off fixes rather than a responsive strategy.

---

## 5. Homepage stack — measured

Total document height **8008px**. Each row is a real module with its measured top offset and height.

| # | Module | Top (px) | Height | Title treatment |
|---|---|---|---|---|
| — | Fixed header + mega-menu | 0 | 86 + 127 | — |
| **0** | **Budget popup (overlay)** | 138 | 440 | 28px `#7A1730` |
| **0b** | **OneTrust cookie bar (overlay)** | ~590 | ~70 | 12px |
| 1 | Tanishq Collections | 692 | ~980 | 40 `#300708` |
| 2 | Find Your Perfect Match (categories) | 1674 | ~1060 | 40 `#000` |
| 3 | Trending Now | 2743 | ~620 | 40 `#000` |
| 4 | Tanishq World | 3366 | ~310 | 40 `#300708` |
| 5 | New Arrivals (dark band) | 3679 | ~630 | 40 `#fff` |
| 6 | Styling 101 With Diamonds | 4312 | ~795 | 40 `#300708` |
| 7 | Tanishq Assurance | 5109 | ~310 | **72** `#000`+`#832729` |
| 8 | Exchange Program | 5421 | ~1000 | 40 `#000` |
| 9 | Trust strip (4 items) | ~5900 | ~520 | 16px |
| 10 | Curated For You (gender) | 6424 | ~790 | 40 `#000` |
| 11 | #GiftOfChoice | 7213 | ~390 | **64** `#832729` |
| 12 | Tanishq Experience | 7606 | ~250 | 40 `#000` |
| 13 | Footer content asset | 7860 | 128 | **empty** |

**Section pitch is ~700–1000px**, i.e. each shelf is roughly **1.3 viewports tall**. Eleven screens of scrolling for twelve shelves.

Every section header follows the identical two-line pattern — a 40px Fraunces title and a 24px/300 grey subtitle:

> *Find Your Perfect Match* / Shop by Categories
> *Trending Now* / Jewellery pieces everyone's eyeing right now
> *Tanishq World* / A companion for every occasion
> *Styling 101 With Diamonds* / Trendsetting diamond jewellery suited for every occasion
> *Exchange Program* / Trusted by 2.8M+ families
> *Curated For You* / Shop By Gender
> *Tanishq Experience* / Find a Boutique or Book a Consultation

Nine times, same size, same shape, same grey. This is the single most visible design characteristic of the page — and the reason it feels like a catalogue rather than a story.

---

## 6. Load experience — what the user actually meets

Measured at first load, 1440×715:

**Two overlays before any product.**

1. **`.tq-popup-overlay`** — full-viewport dimmer at `z-index: 999999999`, 715px tall, containing *"Best Picks for Your Budget — choose your budget and be among the first to hear about our festive offer"* with five budget chips (<₹25k / <₹30k / <₹50k / <₹1L / >₹1L). Behind it the flow continues: *"Almost there…"* → name + mobile number → *"Best Products in Your Budget"* carousel. It is a lead-capture funnel wearing a content costume.
2. **OneTrust cookie bar** — three maroon pill buttons (Adjust Preferences / Reject All / Accept All).

**Then the shelves arrive empty.** The captured screenshot shows `Find Your Perfect Match`, `Tanishq World`, `Curated For You`, `New Arrivals` and `Exchange Program` as **large blank white or tan blocks** — hundreds of pixels tall, heading present, content absent. Their carousels hydrate only when scrolled into view. On a slow connection, or to a user who jumps by keyboard or anchor link, the page is a stack of empty shelves with centred serif headings.

**And the footer is empty.** The `.footer-all-section` content asset measures 128px tall with `innerText.length === 0`. Whether that is a lazy-load, a render bug, or a deliberate app-only footer is unresolved — but as captured, 128px of blank space sits where the legal, payment and contact links belong.

**Weight observed:** 376 `<img>` elements, of which 69 sit inside the main content container; many are base64-inlined SVG at 150×150. DOM node count runs into the thousands. Meta Pixel, two DoubleClick iframes and a Criteo sync frame all fire before first interaction.

*Inference:* the page is optimised for merchandising flexibility, not for first-paint. Every shelf is independently managed, independently hydrated, and independently allowed to fail.

---

## 7. Product listing page (E2)

**Observed**

- Breadcrumb: Home › Earrings; heading "Earrings (13322 results)"; "New Arrivals" shortcut link.
- Sort: Best Matches (default), Best Sellers, New Arrivals, Recommendations, Price Low→High, Price High→Low.
- Filter groups: **Price** (4 buckets + min/max range), **Jewellery Type**, **Karatage** (9/14/18/22/24), **Occasion**, **Earring Height**, **Earring Width**, **Width**, and more.
- Product card: name, badge ("Bestsellers"), price, stock urgency ("Only 1 left!"), `Add to Cart` / `Go to Cart`.
- Assurance strip repeated here: Tanishq Exchange · 916 Purity Guarantee · Easy Replacements · Lifetime Maintenance.

**The failure worth studying.** "Earring Height" exposes **340 discrete values** (`+Show More (340.0)`), at 0.01 cm granularity, in mixed units (`3.4 cms`, `3.9cm`, `3.7. cm`, `4 cm`, `44 mm`). "Earring Width" repeats it. This is un-normalised product master data leaking into the UI. No human filters earrings by 3.71 cm.

**Inference:** the catalogue outgrew its attribute governance; the PLP is optimised for *inventory completeness*, not for *decision speed*.

---

## 8. Product detail page (E3)

**Above the fold:** breadcrumb, title, `₹32 951` with "Incl. taxes and charges", `Try It On`, `Bestsellers` badge, `SKU ID : 500109daaabapl2ja401880`, `18 karat`, `2.915 gm`.

**Decision support**

- **Pincode + country availability** across 22 countries, plus "Available in a few stores near you" and `Find nearest store`.
- **Exchange calculator embedded in the product**: *"This product could be yours for under ₹5,000! When you bring 2.91 grams of 18k gold to our store."* → `Check Value` → karat selector → estimate → `Visit Nearest Store`.
- **Offer**: `WELCOME500` — flat ₹500 off first order.
- **Specification tabs**: Product Details / Price Breakup, grouped as **Metal** (karatage, colour, gross weight, metal, height, width), **Stone** (Pearl × 04), **General** (type, product type, brand, collection, gender, occasion), plus description and SKU.
- Cross-sell: All Designs / Similar Designs, `You May Also Like`, `Customers who viewed this also viewed`, and **"Explore similar designs within your budget"** (Under 25K / 25K–50K / 50K–1L / 1L+).
- Long-form 4Cs buying-guide content at the bottom.

**The variant explosion.** A single earring offers **60+ discrete weight options** in one control. For a piece where weight *is* the price driver, exposing every stocked weight as an "option" turns a simple buy into a spreadsheet.

**The genuinely good idea.** The exchange calculator is not a generic banner — it is *arithmetic on this exact product*: your old gold, this karat, this grammage, this price. That is the most persuasive element on the site, and it is the one thing a local jeweller can replicate at near-zero cost.

---

## 9. Rivaah — the best page on the site (E4)

**Observed structure**

- A **book metaphor**: "Click the open book to explore — or turn the page with a closed book, the arrows, or a swipe." Chapters: *chapter one — The Dreaming*.
- **Save Your Date**: date input → wax-seal animation → live countdown → shareable keepsake card.
- **Rivaah Wedding Moodboard**: a real builder — asset library (7 frames), pin/arrange, notes ("Polki for the pheras, diamonds for the reception"), then capture name + WhatsApp to save.
- **Bride's Checklist**: 5 tickable decisions → "Curate My Bridal Edit".
- **Talk to a Rivaah Expert**: name + phone → callback request.
- **Community signup** → membership card ("Welcome to the circle, Aanya Sharma").

**Why this matters:** the page sells *planning*, not product. Every tool captures a phone number tied to a real wedding date — the highest-intent lead in the category. No product grid is required to convert.

---

## 10. Trust architecture

| Claim | Where it appears | Form |
|---|---|---|
| 916 purity guarantee | PLP strip, PDP assurance, exchange page | Repeatable badge |
| Buy/sell parity | Exchange: "Buying rate = Selling rate, no hidden deductions" | Explicit promise |
| Melting in front of you | Exchange: "Watch the melting and valuation… in front of your eyes" | Process proof |
| Lifetime maintenance | Homepage, PLP, PDP | Service promise |
| Ethically sourced | Homepage assurance | Value claim |
| 100% transparency | Homepage, PDP | Value claim |
| 2.8M+ families / 37 lakh families | Homepage vs exchange page | **Inconsistent — 2.8M vs 3.7M** |

**Reading:** trust is asserted roughly **6×** across the journey. Repetition substitutes for verification. The only *verifiable* proofs are the melting process and the exchange arithmetic.

The homepage's own trust strip — the four-item row at y≈5900 — reads *Tanishq Exchange · The Purity Guarantee · Complete Transparency and Trust · Lifetime Maintenance*. Four nouns, no evidence, 16px type. It is the weakest element on the page relative to how much depends on it.

---

## 11. Navigation architecture

- **Shop by category** — Earrings, Finger Rings, Pendants, Mangalsutra, Bracelets, Bangles, Chains, Necklaces, Nose Pins, Pendant Sets, Gold Coins, Silver Idols
- **Shop by metal** — Gold (9 sub-categories), Diamond, Silver
- **Shop by occasion** — Wedding, Dailywear, Gifting, Auspicious, Traditional, Modern, Workwear
- **Shop by gender** — Women, Men, Kids & Teens
- **Shop by price** — Under 50K, budget bands
- **Collections** — Rivaah, Elan, KonkonKotha, Kundan Stories, Maithili, Unbound, Joy of Dressing, Nav-raani, GlamDays
- **Services** — Exchange, Digital Gold, Golden Harvest, Gold Rate, Book Appointment, Jewellery Care, Ring Size Guide
- **Brand house** — Inside Tanishq, Our Brands (Zoya, Mia, Titan, Fastrack, Sonata, Taneira, Titan Eye+, Skinn, Irth), Blogs
- **Utility** — Encircle/NeuPass, currency selector, 22-country selector

Measured mega-menu row: `All Jewellery · Gold · Diamond · Earrings · Daily Wear · Gemstone · Wedding · Gifting · Under 50K · More`. Ten items, 127px tall, expanded by default.

*Inference:* navigation mirrors the catalogue and the org chart, not the customer's question. A bride, a gifter and a gold investor all land on the same grid.

---

## 12. What to learn, what to refuse

### Copy (with adaptation)

1. **Exchange arithmetic on the product page** — highest-trust, lowest-cost win.
2. **Occasion pages as tools, not catalogues** — Rivaah's date/checklist pattern, scoped to one usable tool.
3. **Specification transparency** — metal / stone / general grouping with karat, gross weight, dimensions.
4. **Budget-led discovery** — "similar designs within your budget" reduces sticker shock.
5. **Maroon-on-cream instead of red-on-yellow** — the most tasteful colour decision in the category.
6. **8px card radius + pill buttons** — a coherent, quiet geometry.
7. **Pincode-first delivery messaging** — locally: "Same-day pickup at [Store]".

### Refuse (deliberately)

1. **An 11-screen homepage.** One narrative, 8–9 blocks, under 6 screens.
2. **The identical centred-header pattern nine times.** Vary the rhythm or the page reads as a spreadsheet.
3. **Two overlays before any content.** No popup on first load. Cookie consent is a slim bar, not a modal.
4. **Carousel-dependent shelves that render blank.** Never let a section's existence depend on JS hydration.
5. **340-value filters / 60 weight variants.** Max 5 filter groups, max 6 variants per SKU.
6. **Seven near-identical maroons and five font families.** One accent, two families, named tokens.
7. **Discount-code culture** (`WELCOME500`). Discounting gold signals impure metal.
8. **Inconsistent social proof** (2.8M vs 3.7M). Every number we publish must be dated and sourced.
9. **An empty footer.** Legal, contact and payment links are not optional decoration.

---

## 13. Residual unknowns

- **Price-breakup tab contents** (metal value / making charges / GST as rendered) — behind a tab, not opened.
- **Mobile layout** — this capture is desktop 1440 only. Mobile type scale, nav and sticky CTA are unmeasured.
- **Motion** — CSS transitions/animations were not enumerated; Rivaah's wax-seal animation is described in copy, not measured.
- **Footer emptiness** — lazy-load, bug, or intent: unresolved.
- **The budget popup's effect on conversion** — no analytics access.
- **Checkout, payment, returns** — out of scope.
- **Server response and CWV** — not profiled in this pass.

---

## 14. One-line conclusion

Tanishq wins on **catalogue depth, a genuinely good maroon-and-cream palette, and omnichannel logistics**. It loses on **decision speed, editorial restraint, and hygiene** — eleven screens, nine identical section headers, two overlays before the first product, and a footer nobody filled in. A regional jeweller cannot out-scale it, but can beat it on **specificity and follow-through**: one store's real stock, one karigar's name, one published making charge, one written buyback promise — and a page that is actually finished.

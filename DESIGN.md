---
name: On Repeat
description: Pasaporte Sellado — the site is a travel document issued in Bogotá: security-paper cream ground, wine chapter bands, gold rules, Passport Archivo display, Nunito reading, monospace document codes and MRZ strips. Hero, footer and nav stay on their original system, untouched.
colors:
  security-paper: "#e8dcc0"
  wine: "#5a1a2b"
  card-cream: "#f4ecd9"
  ink: "#2b2018"
  field-label: "#6b5b3f"
  dek-brown: "#5b4a33"
  stamp-blue: "#2f5d8c"
  stamp-gold: "#8a6d3b"
  wine-hover: "#47151f"
typography:
  display: "Passport Archivo (self-hosted variable Archivo, 900, wdth 76–80)"
  body: "Passport Nunito (self-hosted Nunito)"
  mono: "ui-monospace / SF Mono / Menlo / Consolas"
  display-role: "Holder names, chapter titles, record headlines, stamps, proof numbers"
  body-role: "Deks, reading copy, legal text"
  mono-role: "Document codes, MRZ strips, field labels, row numbers, metadata"
---

# On Repeat — Pasaporte Sellado

On Repeat is a Colombian music media and audiovisual production studio in Bogotá. The site is a **travel document**: a passport issued by an issuing authority, where every chapter is a spread, a stamped entry or a printed record. The unit of presentation is the document page — security paper, ruled data fields, machine-readable strips, entry stamps pressed at angles.

This document is the implementation reference for `src/app/passport.css`, `src/components/sections/passport.module.css` and every public route. The approved decision comp (`.impeccable/mocks/decision/challenger-passport.webp`, 1440×5050) and the direction contract in `.impeccable/surfaces/home.md` are the source of truth when this document and personal taste disagree.

**Scope note:** the hero (wordmark + video) and `BrandFooter` are pixel-identical on every route and keep their original system. `BrandNav` is untouched. This document describes the passport world that covers everything below the hero.

---

## 1. Design principles

1. **One document, one issuing voice.** Every route is a page of the same passport: same paper, same rules, same codes.
2. **The record is the argument.** Reach is printed as data fields (1.4M views, 14.3% engagement, 95 videos, 180 días, 7,800 views/día, 14,700 views/video, 3× TikTok engagement, 11 ediciones), never sold as hero metrics.
3. **Stamps, not pills.** Emphasis comes from double-border stamps, rotated seals and MRZ strips. No eyebrow labels above headings — the heading carries its own weight.
4. **Display shouts in Archivo.** Uppercase Passport Archivo 900 at wdth 78 for every display line. Nunito reads. Monospace carries codes, data and measurement.
5. **Ink rules, honest edges.** 2.5px ink rules, framed photo slots, offset block shadows on buttons only. No gradients, no glass, no glow.
6. **Photography is the content.** Real concert footage, artist imagery, magazine covers, cover archive and production stills. Never stock, never generated.
7. **Content and behaviour are preserved.** Every route, Supabase query, API proxy, form, notification, map and playback control stays intact. This is a restyle, not a rebuild.
8. **One system across routes.** All public pages share the `pp-*` vocabulary in `src/app/passport.css`. Pages differ in composition, not in world.
9. **The admin is a separate product.** shadcn admin screens are out of scope and never receive the passport scope.

---

## 2. Colour

Tokens are literals in `src/app/passport.css` (route kit) and `src/components/sections/passport.module.css` (home chapters).

| Token | Hex | Role | Typical use |
|---|---|---|---|
| Security paper | `#e8dcc0` | Primary ground | `.pp-paper` sections, page background, stamp fills |
| Wine | `#5a1a2b` | Dark chapter field | `.pp-wine` bands, primary buttons, strong type accents |
| Wine hover | `#47151f` | Button hover | `.pp-btn:hover` |
| Card cream | `#f4ecd9` | Card stock | `.pp-card`, `.pp-card-flat`, callouts |
| Ink | `#2b2018` | Type and rules | Body text, 2.5px rules, `.pp-btn-ink` |
| Field label | `#6b5b3f` | Secondary labels | `.pp-doc`, `.pp-field-k`, `.pp-meta`, row numbers |
| Dek brown | `#5b4a33` | Reading secondary | `.pp-dek` on paper/cream, captions |
| Stamp blue | `#2f5d8c` | Entry-stamp ink | `.pp-corner` seals, blue stamps |
| Stamp gold | `#8a6d3b` | Rule/stamp ink | Button borders, `.pp-seal`, wine-band top rule (6px) |
| Wine-band text | `#e8dcc0` / `rgba(232,220,192,0.75–0.9)` | Type on wine | Titles, deks, MRZ inside `.pp-wine` |

### Grounds

- `.pp-paper` — security paper: `#e8dcc0` plus the comp's ruled/radial grain (two repeating radial gradients in stamp blue and gold, 1px horizontal ruling in wine 5%).
- `.pp-cream` — plain `#f4ecd9` for long reading sections.
- `.pp-wine` — `#5a1a2b` with a 6px gold top rule; the dark chapter.
- `.pp-page` scopes the whole system: routes render `className="onrepeat pp-page …"`.

---

## 3. Typography

### Families

| Role | Font | Source | Notes |
|---|---|---|---|
| Display | **Passport Archivo** | `public/fonts/archivo.woff2` via `@font-face` in `passport.css` | Weight 900, `font-variation-settings: "wdth" 76–80`, uppercase, line-height 0.95 |
| Body | **Passport Nunito** | `public/fonts/nunito.woff2` via `@font-face` | Reading copy, deks, legal text |
| Mono | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` | System stack | Document codes, MRZ, field labels, row numbers |
| Legacy (hero/footer/nav) | Anton wordmark, original nav/footer faces | `next/font` in `layout.tsx` | Untouched; do not migrate |

### Utilities

- `.pp-title` — the display voice. Uses the doubled-selector trick (`.pp-title.pp-title`, specificity 0,2,0) to beat `.onrepeat h1..h6 { font-family/weight/letter-spacing: inherit }` (0,1,1) in `globals.css`. `clamp(2.4rem, 9vw, 6.5rem)`.
- `.pp-title-sm` — secondary display: `clamp(2.2rem, 6vw, 4.4rem)`.
- `.pp-dek` — reading lede: `clamp(1rem, 1.4vw, 1.125rem)`, line-height 1.55, max-width 620px.
- `.pp-meta` — mono uppercase metadata, 12px, 0.14em tracking, `#6b5b3f`.
- `.pp-mono` — mono stack with 0.14–0.3em tracking for codes and labels.
- `.pp-doc` — chapter head: flex row, label left / code right, 2.5px ink bottom rule, 12px, 0.3em tracking; the code renders in wine (`strong`).
- `.pp-stamp`, `.pp-seal` — rotated stamp labels (−1.5deg / 12deg) with double borders.

### Scale

| Role | Size | Line height | Tracking |
|---|---|---|---|
| Display title | `clamp(2.4rem, 9vw, 6.5rem)` | 0.95 | normal, uppercase |
| Secondary display | `clamp(2.2rem, 6vw, 4.4rem)` | 0.95 | normal, uppercase |
| Row title | 17px | 1.35 | normal |
| Deks | `clamp(1rem, 1.4vw, 1.125rem)` | 1.55 | normal |
| Doc head / meta | 12px | 1.2–1.4 | 0.14–0.3em, uppercase |
| MRZ | `clamp(11px, 1.4vw, 14.5px)` | — | 0.16em, `word-break: break-all` |

---

## 4. Spacing, grid and radius

- **Wrap:** `.pp-wrap` = `min(1160px, 100% - 48px)`, centred (32px below 640px).
- **Sections:** `.pp-sec` vertical rhythm; `.pp-sec-sm` for compact bands.
- **Grid:** 12-column Tailwind grids inside `.pp-wrap` for chapter layouts; `.pp-fields` is `repeat(auto-fit, minmax(180px, 1fr))` for data blocks.
- **Radius:** buttons `40px` (pill), seals `20px`, cards and frames `0`. Document surfaces are square; pills are for controls.
- **Rules:** 2.5px ink borders (`.pp-doc`, `.pp-card-flat`), 1px row separators, 6px gold rule on wine bands.

---

## 5. Surfaces

1. **Security paper (`.pp-paper`).** Default chapter ground.
2. **Plain cream (`.pp-cream`).** Long reading and galleries.
3. **Wine band (`.pp-wine`).** Dark chapter: records, closing CTAs, social head. Gold 6px top rule.
4. **Card stock (`.pp-card` / `.pp-card-flat`).** `#f4ecd9`, 2–2.5px ink border; `.pp-card` carries a 4px offset block shadow (`4px 4px 0 rgba(43,32,24,0.28)`) — the world chose its own depth system.
5. **Framed photo (`.pp-frame`).** 2.5px ink border, `#cfc3a6` mat, grayscale-ish filter, ink caption bar (`.pp-frame-cap`).
6. **Corner seal (`.pp-corner`).** 44px rotated double-border circle stamped on card corners; hosts must be `position: relative` (`.pp-card` sets it — CSS multi-column hosts break absolute positioning in Chromium, so masonry uses `grid`, not `columns-*`).
7. **MRZ strip (`.pp-mrz`).** Monospace machine-readable line under a 2px rule; the document's signature footer.

---

## 6. Components

### Document kit (`src/app/passport.css`)

- **Chapter head:** `.pp-doc` (label + `OR · XXX · NNN` code) above a `.pp-title`.
- **Register rows:** `.pp-rows` → `.pp-row` (grid: number / title / `.pp-seal` badge). Collapses to two columns below 720px with the seal wrapping under the title.
- **Buttons:** `.pp-btn` (wine fill, 3px gold border, 40px radius, offset gold shadow, uppercase 900), variants `.pp-btn-ink` and `.pp-btn-cream`. Hover deepens; `:active` presses 2px into its own shadow.
- **Text links:** `.pp-link` — mono uppercase with a 2px underline, 44px target.
- **Data fields:** `.pp-fields` / `.pp-field-k` (10px label, 0.24em tracking) / `.pp-field-v`.

### Home chapters (`src/components/sections/passport.module.css`)

Home is a fixed 1440×5050 plate: the passport spread (`.book`, `.pageLeft` identity page with `.fields`, `.photoSlot`, `.mrz`; `.pageRight` entry page with four angled stamps `.st1–.st4` and the `.visa` CTA), the `.proof` strip (95 · 180 · 7,800 · 3×), the wine `.records` band with `.rec` register rows, `.covers` (11 ediciones), `.prodGrid` production chapter and the `.authority` card. A responsive layer (≤1199px, ≤900px, ≤560px) folds the spread to one column, re-enters stamps/MRZ/photo into flow and steps display sizes down; desktop ≥1200px is untouched.

### Legacy surfaces kept intact

- **Hero** (`src/components/sections/hero.tsx`): wordmark + video, pixel-identical everywhere.
- **Footer** (`src/components/brand/BrandFooter.tsx`): untouched.
- **Nav** (`src/components/brand/BrandNav.tsx`): untouched; `Contacto` opens the contact side panel (`src/components/contact-form.tsx`), which routes render with `pp-*` styling around it.
- **Contact panel:** keep behaviour (Escape/backdrop close, focus trap); visual skin follows the route kit where the route owns the markup.

---

## 7. Imagery

- Prioritise real On Repeat material: concert photography, artist portraits, magazine covers, cover archive, production stills, TikTok thumbnails. Never substitute stock or AI imagery.
- Never invent artists, campaigns, clients, testimonials or metrics.
- Give every image frame a reserved ratio (`aspect-square`, `aspect-[3/4]`, fixed height) so cards keep their shape while assets stream in.
- Stored Supabase URLs may use `/storage/v1/render/image/`; `displayImageUrl()` in `src/lib/images.ts` rewrites them to the public object URL because image transformations are not enabled on the tenant.
- The Supabase storage bucket may answer `402` when the project is out of quota; images then fail in any environment. That is infrastructure, not a styling defect.

---

## 8. Motion

- One authored moment: the **press reveal** — blocks land from just above scale and settle, staggered down the page (`Reveal` with `press`), plus one MRZ scanner sweep when the document lands.
- Stamps keep their individual rotation through the entrance.
- Hover: buttons press 2px, rows tint to wine, images scale ≤1.03 behind their frames.
- `prefers-reduced-motion: reduce` collapses everything to static; captures are always taken under reduced motion.
- Disallowed: parallax, scroll-jacking, perpetual float, bounce, gradient sweeps.

---

## 9. Navigation and routing

All existing destinations stay: `/`, `/videos`, `/cover`, `/magazines`, `/magazines/[slug]`, `/pricing`, `/checkout`, `/social-media`, `/mapa`, `/privacy-policy`, `/terms`, plus the admin surface. No route renames, no removed pages, no altered queries, no changed API contracts. Menu content still comes from Supabase `menu_items`.

Public routes on the passport kit: `/`, `/videos`, `/cover`, `/magazines`, `/magazines/[slug]`, `/pricing`, `/social-media`, `/mapa`, `/privacy-policy`, `/terms`. `/checkout` and `/admin` stay on their own systems.

---

## 10. Responsive behaviour

- Mobile-first; every chapter reads as a single column.
- The home spread folds at ≤900px: identity page stacks over entry page, stamps become a wrapping row, MRZ and photo re-enter the flow; proof cells collapse 4→2→1.
- Display sizes step down via `clamp`; `.pp-wrap` gutters tighten to 32px below 640px.
- Register rows collapse from three columns to two below 720px.
- Touch targets are at least 44px (`.pp-link`, nav, markers).
- Test at 360, 390, 768, 1024, 1440 and 1920 widths. No horizontal overflow anywhere; long legal titles must not clip at 390.

---

## 11. Do / Don't

**Do**

- Set display lines in Passport Archivo 900 uppercase.
- Label chapters with `.pp-doc` codes (`OR · … · NNN`).
- Use wine bands for dark chapters and gold rules for their edges.
- Keep metrics printed as data fields and registers.
- Keep real content, routes and behaviour untouched.

**Don't**

- Don't add a kicker or eyebrow above a heading — it is a banned pattern, not a default.
- Don't use gradient text, glass/blur decoration or glow.
- Don't use section numbers (01/02/03) unless the sequence carries information.
- Don't nest cards or build icon+heading+text grids as page structure.
- Don't restyle the hero, footer, nav or admin with passport classes.
- Don't invent content, pricing, testimonials or metrics.

---

## 12. Implementation map

| Concern | File |
|---|---|
| Route kit (fonts, grounds, doc components) | `src/app/passport.css` |
| Home chapters (spread, proof, records, covers, production, authority) | `src/components/sections/passport.module.css` + `passport.tsx` |
| Tokens, legacy utilities, motion | `src/app/globals.css` |
| Font loading (legacy hero/nav faces) | `src/app/layout.tsx` |
| Navigation + overlay | `src/components/brand/BrandNav.tsx` |
| Footer | `src/components/brand/BrandFooter.tsx` |
| Hero | `src/components/sections/hero.tsx` |
| Contact side panel | `src/components/contact-form.tsx` |
| Motion tokens | `src/lib/motion.ts` |
| Home composition | `src/app/page.tsx` |
| Route exemplars | `src/app/videos/page.tsx`, `src/app/cover/page.tsx`, `src/app/mapa/page.tsx` |
| Legal documents | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` |
| Direction contract | `.impeccable/surfaces/home.md` |
| Approved comp | `.impeccable/mocks/decision/challenger-passport.webp` |

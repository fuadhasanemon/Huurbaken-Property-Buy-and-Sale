# Huurbaken design reference

Static HTML design files for Huurbaken, a fictional German company that buys rented homes and buildings directly from their owners. These files are the visual and content reference for the production build.

Open `index.html` in a browser. Everything works offline except the Google Fonts request.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: hero with quick lead form, owner situations, 4-step process, comparison table, property types, tenant reassurance, FAQ, CTA |
| `verkopen.html` | Lead form in three steps (property, tenancy, contact), prefilled from the home form via `?pc=&nr=&type=` |
| `bedankt.html` | Confirmation after submitting |
| `werkwijze.html` | How it works: steps, valuation criteria, documents, FAQ |
| `over-ons.html` | About: facts, story, timeline, team (test personas) |
| `merk.html` | Brand guidelines: logo, colours, type, voice |

`assets/site.js` holds the full NL/EN dictionary (`T.nl`, `T.en`), the shared header and footer, the language switch (stored in localStorage, overridable with `?lang=en`), the postcode check that lights the window, and the step form logic.

## Brand

**Concept.** A Dutch canal-house gable with one lit window. *Huur* means rent and *baken* means beacon. In the hero, typing a valid postcode lights the owner's window in the skyline.

**Logo files** (`assets/`)
- `logo.svg`: full logo on light backgrounds (wordmark outlined, no font needed)
- `logo-inverse.svg`: for dark backgrounds
- `logo-mark.svg`: gable mark only
- `favicon.svg`, `favicon.ico` (16/32/48), `apple-touch-icon.png` (180), `icon-512.png`

**Colours**

| Name | Hex | Use |
|---|---|---|
| Gracht (canal green) | `#0F3B3A` | Primary brand colour, dark sections |
| Baken (beacon yellow) | `#F2B705` | Calls to action and the lit window only |
| Kalk (lime-wash) | `#EEF1EC` | Page background |
| Inkt (ink) | `#13211F` | Body text, footer |
| Steen (stone) | `#5E706B` | Secondary text |
| Lijn (line) | `#C9D6D1` | Borders and rules |

Contrast: Inkt on Kalk 14.6:1, Kalk on Gracht 10.8:1, Inkt on Baken 9.1:1, Steen on Kalk 4.6:1 (all WCAG AA).

**Fonts** (Google Fonts, SIL Open Font License)
- Bricolage Grotesque: headings and wordmark (700, width 88)
- Public Sans: body text and interface (400 to 700)

Type scale ratio 1.25 on an 18 px base.

All company details, figures, people and contact information are test data.

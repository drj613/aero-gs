# XPG Design System Studio (`xpg-designsystem`)

A zero-build design system iteration workbench and multi-theme playground exploring blends of **Windows XP Luna**, **Windows 7 Aero Glass**, and **Apple Liquid Glass**.

## Quick start

- **Open directly from disk:** open [index.html](index.html) in any modern browser.
- **Local dev server:** `npm run dev` (serves at `http://127.0.0.1:4173`, override with `PORT=...`).
- **Verify all references & script syntax:** `npm run check`.

## Studio v2 Capabilities

- **5 Workspace Views:**
  1. **Component Matrix** — Full state matrix (Rest / Hover / Active / Focus / Disabled), glossy lacquered circular orb buttons, custom micro-controls (checkbox, radio, switch, Liquid Glass slider, progress), refracting photo lens, selectable table, badges, alerts, and modals.
  2. **App Specimen** — Cohesive desktop file-studio specimen with interactive window controls, places sidebar, breadcrumbs, and inspector.
  3. **Light × Dark Split** — Side-by-side Light and Dark parity view for the active theme.
  4. **Compare** — Pick any two themes (and independent Light/Dark modes) side by side.
  5. **Tokens & WCAG** — Live computed WCAG contrast audit (AAA / AA / Fail) and full resolved semantic token table.
- **Live Material Lab:** Honest lighting, glass, optical lens, and geometry controls mapped directly to `--t-*` custom properties.
- **Stress-Test Backdrops & A11y Simulations:** Test glass legibility over Bliss Sky, Aero Aurora, Obsidian Mesh, photos, or neutral grids, and toggle Reduced Transparency, High Contrast, and Reduced Motion live.
- **Real Token Export:** Copy or download `:root` CSS Custom Properties or W3C Design Tokens JSON (`.tokens.json`), plus save snapshots locally.

## Theme Packs (14 Themes)

- **Curated Originals (`src/themes/originals/`):** `Iris`, `Ledger`, `Hillside` (upgraded with a full midnight-cobalt dark mode), `Relay`.
- **Fresh Neon (`src/themes/neon/`):** 3 XP+Aero+Glass tri-blends + 2 zero-XP Aero+Glass blends.
- **Fresh Opus (`src/themes/opus/`):** 3 XP+Aero+Glass tri-blends + 2 zero-XP Aero+Glass blends.

## Project structure

```text
├── index.html                  # Zero-build entry point
├── assets/                     # Bundled offline artwork & SVG icons
├── docs/
│   ├── THEME_CONTRACT.md       # Authoring spec for theme packs
│   └── design/                 # Source briefs (Windows XP, Windows 7 Aero, Liquid Glass)
├── scripts/
│   ├── dev.mjs                 # Zero-dependency local HTTP server
│   └── check.mjs               # Asset, CSS url(), and JS syntax verifier
└── src/
    ├── styles/
    │   ├── layers.css          # Explicit CSS @layer cascade order
    │   ├── workbench.css       # Neutral design-tool chrome
    │   └── components.css      # Layered component primitives, optics & a11y
    ├── studio/
    │   ├── registry.js         # Theme pack registry, SVG lens engine & WCAG math
    │   ├── exporters.js        # CSS Custom Properties & W3C DTCG JSON exporters
    │   ├── specimens.js        # 5 workspace view renderers
    │   └── app.js              # Studio state, filters, Material Lab & keyboard shortcuts
    └── themes/
        ├── originals/          # Curated favorites (Iris, Ledger, Hillside, Relay)
        ├── neon/               # 5 fresh themes by Gemini 4 Neon
        └── opus/               # 5 fresh themes by Claude Opus 5.5
```

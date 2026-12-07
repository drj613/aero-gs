# XPG Design System Studio (`xpg-designsystem`)

A zero-build design system iteration workbench and multi-theme playground exploring blends of **Windows XP Luna**, **Windows 7 Aero Glass**, and **Apple Liquid Glass**.

## Quick start

- **Open directly from disk:** open [index.html](index.html) in any modern browser.
- **Local dev server:** `npm run dev` (serves at `http://127.0.0.1:4173`, override with `PORT=...`).
- **Verify all references & script syntax:** `npm run check`.

## Studio v2 Capabilities

- **6 Workspace Views:**
  1. **Page Previews** (default) — Eleven realistic, interactive web-app pages rendered inside a browser viewport using each theme's tokens and web primitives: **Dashboard**, **Clients** (admin CRUD table & inspector), **Projects** (4-column Kanban board), **Inbox** (mail), **Chat** (channels & DMs), **Library** (asset grid & inspector), **Docs** (handbook), **Settings**, **Checkout** (plan upgrade), **Sign in** (auth card), and **Marketing site**. Switch between *This theme*, *Light × Dark*, and *All themes* side by side. The Settings page's accent swatches and Light/Dark tiles drive the studio itself. Deep-link with `?view=pages&page=clients&layout=all`.
  2. **Component Matrix** — Full state matrix (Rest / Hover / Active / Focus / Disabled), glossy lacquered circular orb buttons, custom micro-controls (checkbox, radio, switch, Liquid Glass slider, progress), refracting photo lens, selectable table, badges, alerts, and modals.
  3. **App Specimen** — Cohesive web asset-studio specimen with app header, places sidebar, breadcrumbs, and inspector.
  4. **Light × Dark Split** — Side-by-side Light and Dark parity view for the active theme.
  5. **Compare** — Pick any two themes (and independent Light/Dark modes) side by side.
  6. **Tokens & WCAG** — Live computed WCAG contrast audit (AAA / AA / Fail) and full resolved semantic token table.
- **Live Material Lab:** Honest lighting, glass, optical lens, and geometry controls mapped directly to `--t-*` custom properties.
- **Stress-Test Backdrops & A11y Simulations:** Test glass legibility over Bliss Sky, Aero Aurora, Obsidian Mesh, photos, or neutral grids, and toggle Reduced Transparency, High Contrast, and Reduced Motion live.
- **Real Token Export:** Copy or download `:root` CSS Custom Properties or W3C Design Tokens JSON (`.tokens.json`), plus save snapshots locally.

## Curated Themes (6 Themes)

- **Aero + Glass (0% XP):** `Iris`, `Ledger`, `Glacier Prism`, `Glacier Hall`
- **XP + Aero + Glass:** `Hillside` (with full midnight-cobalt dark mode), `Relay`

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
    │   ├── components.css      # Layered web-app primitives, optics & a11y
    │   ├── pages.css           # Page Previews shell, core pages & theme accents
    │   └── pages-more.css      # Additional Northwind web pages (clients, projects, chat, docs, checkout, sign-in)
    ├── studio/
    │   ├── registry.js         # Theme pack registry, SVG lens engine & WCAG math
    │   ├── exporters.js        # CSS Custom Properties & W3C DTCG JSON exporters
    │   ├── specimens.js        # Matrix / App / Audit view renderers
    │   ├── shell.js            # Shared web-app shell (appbar, sidenav, bottombar)
    │   ├── pages.js            # Page Previews registry, kit & 5 core pages
    │   ├── pages-more.js       # 6 additional web-app pages (clients, projects, chat, docs, checkout, sign-in)
    │   └── app.js              # Studio state, filters, Material Lab & keyboard shortcuts
    └── themes/
        ├── themes.js           # Unified 6-theme descriptors
        └── themes.css          # Scoped @layer theme styles (light + dark, zero nested blurs)
```

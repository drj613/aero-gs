# XPG Design System Studio — Theme Authoring Contract

The core pack lives in [src/themes](../src/themes). Register each descriptor in [themes.js](../src/themes/themes.js) and put its scoped rules in [themes.css](../src/themes/themes.css). The studio loads these sources directly.

Run `npm run build:css` to regenerate [xpg.css](../xpg.css). The build uses the registry’s `materialTokens()` function to serialize the same defaults and units as the Material Lab. It includes the shared components, accessibility rules, and both appearances of every core theme. Keep the stylesheet self-contained. Put studio wallpapers and other image references in [workbench.css](../src/styles/workbench.css).

Run `npm run check` before committing both the sources and the generated stylesheet.

---

## 1. JavaScript Theme Descriptor (`themes.js`)

```js
window.XPG.registerThemePack('pack-id', [
  {
    id: 'pack-theme-slug',          // globally unique CSS-safe id (prefix with pack name, e.g. 'neon-...' or 'opus-...')
    name: 'Theme Name',             // short evocative name
    author: 'core',
    family: 'tri-blend',            // 'tri-blend' (XP + Aero + Glass) | 'aero-glass' (0% XP)
    tagline: 'Concise 3-5 word summary',
    description: '1-2 sentences describing the visual identity and material balance.',
    rationale: {
      thesis: 'How this design language synthesizes its source eras without feeling muddied or flat.',
      fromXP: 'Specific structural/material traits drawn from Windows XP (or "None — 0% XP").',
      fromAero: 'Specific optical/structural traits drawn from Windows 7 Aero.',
      fromGlass: 'Specific refractive/adaptive traits drawn from Apple Liquid Glass.',
      typography: 'Typeface stack, weight discipline, and tracking rationale.'
    },
    sources: { xp: 30, aero: 35, glass: 35 }, // numeric weights (xp MUST be 0 for 'aero-glass' family)
    accent: '#2563eb',
    swatches: ['#2563eb', '#0d9488', '#7c3aed', '#c2410c', '#be123c'], // 4-6 curated accents
    tuning: {
      lightAngle: 145,      // deg (90..220)
      gloss: 55,            // % (0..100)
      rim: 68,              // % (0..100)
      shadow: 18,           // px (0..36)
      shellOpacity: 64,     // % (15..100)
      blur: 18,             // px (0..40)
      surfaceOpacity: 96,   // % (65..100)
      tint: 32,             // % (0..100)
      bend: 10,             // px (0..20)
      zoom: 14,             // % (0..40)
      spring: 65,           // % (0..100)
      windowRadius: 16,     // px (0..32)
      controlRadius: 9,     // px (0..24)
      frameWidth: 6,        // px (1..12)
      controlHeight: 34,    // px (28..44)
      spacing: 12           // px (6..20)
    },
    capabilities: {
      headerStyle: 'aero',          // 'luna' | 'aero' | 'capsule' | 'minimal'
      glassBottomBar: false,        // Aero Photo-Viewer-style lower glass bar
      groupedFieldsets: false,      // XP-style legend-in-border fieldsets
      iconStyle: 'dimensional'      // 'glossy' | 'dimensional' | 'monochrome'
    }
  }
]);
```

---

## 2. Live Material Lab Variables (Injected Automatically)

The studio sets these CSS custom properties directly on every `.xpg-canvas[data-theme="<id>"]` container so every theme responds live to the Material Lab sliders:

| Variable | Type / Range | Meaning |
| --- | --- | --- |
| `--t-accent` | hex color | Active accent swatch |
| `--t-light-angle` | `90deg`–`220deg` | Shared directional light angle |
| `--t-gloss` | `0`–`1` | Specular / crown highlight intensity |
| `--t-rim` | `0`–`1` | Edge rim-light intensity |
| `--t-shadow` | `0px`–`36px` | Elevation shadow blur depth |
| `--t-shell-opacity` | `0.15`–`1` | Window frame / floating glass opacity |
| `--t-blur` | `0px`–`40px` | Backdrop blur radius |
| `--t-surface-opacity` | `0.65`–`1` | Inner content surface backing opacity |
| `--t-tint` | `0%`–`100%` | Accent tint blend into shell/glass |
| `--t-bend` | `0px`–`20px` | SVG displacement lens strength |
| `--t-photo-filter` | `url(#...)` or `none` | Resolved SVG displacement filter |
| `--t-zoom` | `1`–`1.4` | Lens magnification factor |
| `--t-spring` | `0`–`1` | Press & spring transition intensity |
| `--t-window-radius` | `0px`–`32px` | Outer window corner radius |
| `--t-control-radius` | `0px`–`24px` | Button/input/pill corner radius |
| `--t-frame-width` | `1px`–`12px` | Outer window frame padding |
| `--t-control-height` | `28px`–`44px` | Minimum hit height of interactive controls |
| `--t-spacing` | `6px`–`20px` | Core layout gap/rhythm |

---

## 3. Required Semantic & Material Tokens (`themes.css`)

The studio supplies both `data-theme="<id>"` AND `data-appearance="light"|"dark"` (with matching `color-scheme: light` or `dark`). Define light defaults on `.xpg-canvas[data-theme="<id>"]` and dark overrides on the same selector with `[data-appearance="dark"]`. Plain canvases use the surface color. Adding `data-backdrop="theme"` displays the theme gradient.

```css
@layer theme {
  .xpg-canvas[data-theme="pack-slug"] {
    /* Use CSS gradients as the fallback for optional studio wallpaper. */
    --xpg-backdrop: ...;

    /* Surface tiers */
    --xpg-shell-bg: ...;          /* Window frame surface (use --t-shell-opacity, --t-tint, --t-accent) */
    --xpg-surface: ...;           /* Main opaque/backed document surface */
    --xpg-surface-raised: ...;    /* Elevated cards / panels */
    --xpg-surface-sunken: ...;    /* Inputs, tracks, inset wells */
    --xpg-chrome-strip: ...;      /* Toolbars / command strips / headers */
    --xpg-glass-bg: ...;          /* Floating Liquid Glass bars, docks, pills */

    /* Ink & semantic contrast (MUST meet WCAG AA >= 4.5:1 in BOTH light and dark modes!) */
    --xpg-ink: ...;
    --xpg-ink-muted: ...;
    --xpg-ink-caption: ...;
    --xpg-ink-on-accent: ...;

    /* Borders, rims, elevation */
    --xpg-border: ...;
    --xpg-border-strong: ...;
    --xpg-rim-light: ...;         /* Top/left specular edge */
    --xpg-rim-shadow: ...;        /* Bottom/right grounded edge */
    --xpg-focus-ring: ...;

    /* Accent & interactive states */
    --xpg-accent-fill: ...;       /* Mix --xpg-accent-strong into the primary background */
    --xpg-accent-ink: ...;        /* Accent text on raised surfaces */
    --xpg-selection-bg: ...;
    --xpg-selection-ink: ...;
    --xpg-selection-border: ...;
    --xpg-hover-bg: ...;
    --xpg-hover-border: ...;
    --xpg-hover-glow: ...;

    /* Status tones */
    --xpg-danger-bg: ...;
    --xpg-danger-ink: ...;
    --xpg-danger-border: ...;
    --xpg-success-bg: ...;
    --xpg-success-ink: ...;
    --xpg-warning-bg: ...;
    --xpg-warning-ink: ...;

    /* Typography */
    --xpg-font-ui: ...;
    --xpg-font-display: ...;
    --xpg-font-caption: ...;
    --xpg-font-mono: ui-monospace, 'SFMono-Regular', Consolas, monospace;
    --xpg-tracking-display: -0.015em;
  }

  .xpg-canvas[data-theme="pack-slug"][data-appearance="dark"] {
    /* Genuine dark mode — dark surfaces, dark glass, adjusted rims & contrast! */
  }
}
```

---

## 4. Component Class Hooks Available for Bespoke Styling

Keep selectors inside `@layer theme` and scope them to `.xpg-canvas[data-theme="<id>"]`. The [component catalog](../src/studio/catalog.js) contains the markup that developers copy. Put reusable styles in [components.css](../src/styles/components.css) and theme-specific styles in [themes.css](../src/themes/themes.css).

- **Panels and layout** use `.xpg-panel`, `.xpg-panel-head`, `.xpg-panel-body`, `.xpg-row`, `.xpg-stack` and `.xpg-join`. The panel variables `--xpg-panel-bg`, `--xpg-panel-head`, `--xpg-panel-border` and `--xpg-panel-ink` configure the surfaces and header color.
- **Control finishes** use `--xpg-control-sheen`, `--xpg-control-bg`, `--xpg-primary-sheen`, `--xpg-input-border` and `--xpg-progress-paint`. Check the highlights on pressed and focused controls.
- **Native controls** include `.xpg-field`, `.xpg-range`, `.xpg-segments`, `.xpg-disclosure`, `.xpg-photo-card`, and `progress.xpg-progress`. Keep their examples functional outside the studio.

- **Web App Shell & Chrome:** `.xpg-app`, `.xpg-appbar`, `.xpg-appbar-brand`, `.xpg-appbar-title`, `.xpg-appbar-logo`, `.xpg-appbar-actions`, `.xpg-appbar-btn`, `.xpg-sidenav`, `.xpg-app-main`, `.xpg-bottombar` (`.is-glass`)
- **Layout & Chrome:** `.xpg-toolbar`, `.xpg-sidebar`, `.xpg-task-group`, `.xpg-task-head`, `.xpg-fieldset`, `.xpg-card`, `.xpg-metric-card`, `.xpg-breadcrumbs`
- **Buttons:** `.xpg-btn`, `.xpg-btn-primary`, `.xpg-btn-sm`, `.xpg-btn-lg`, `.xpg-btn-outline`, `.xpg-btn-default` (distinct Enter/default command!), `.xpg-btn-ghost`, `.xpg-btn-danger`, `.xpg-btn-icon`, plus `.is-hover`, `.is-active`, `.is-focus` preview state classes
- **Custom Micro-Controls (strongly encouraged!):**
  - `.xpg-input`, `.xpg-select`
  - `.xpg-checkbox` (custom `<input type="checkbox">` with `appearance: none` + `::after` checkmark)
  - `.xpg-radio` (custom `<input type="radio">` with `appearance: none` + `::after` dot)
  - `.xpg-switch` (pill toggle switch with tactile/glass thumb)
  - `.xpg-slider-track`, `.xpg-slider-fill`, `.xpg-slider-thumb` (Liquid Glass lens slider)
  - `.xpg-progress`, `.xpg-progress-fill` (e.g. XP segmented blocks, Aero glossy green shimmer, Liquid Glass pill)
- **Tabs, Tables, Feedback & Optics:**
  - `.xpg-tabs`, `.xpg-tab`, `.xpg-tab-lens` (sliding glass pill)
  - `.xpg-table`, `.xpg-table tr.is-selected`
  - `.xpg-badge`, and `.xpg-alert` with `data-tone` set to `info`, `success`, `warning`, or `danger`
  - `.xpg-dialog`, `.xpg-photo-lens`, `.xpg-photo-action`
- **Page Previews (`src/styles/pages.css` & `src/styles/pages-more.css`):** every page is built from the hooks above, so token work carries over automatically. For page-level signature details, these hooks and custom properties are also available under `[data-theme="<id>"]`:
  - `.pg-root` custom properties: `--pg-headline-font`, `--pg-headline-weight`, `--pg-headline-tracking`, `--pg-pane`, and `--pg-c1`…`--pg-c5` (chart/accent palette derived from the accent + `swatches`)
  - App surfaces: `.pg-pane`, `.pg-actionbar`, `.pg-mail-item.is-selected`, `.pg-tile.is-selected`, `.pg-cta`, `.pg-plan.is-featured`

---

## 5. Accessibility & Quality Non-Negotiables

1. **Both Light AND Dark modes must be real, deliberate, and AA-compliant (≥ 4.5:1 contrast for body, captions, muted text, badges, and buttons).**
2. **Respect `--t-*` live material variables** so the Material Lab sliders genuinely modulate gloss, blur, shell opacity, corner radii, rim light, and light angle.
3. **Never put unbacked glass directly behind dense table rows or long form text**—reserve translucency/refraction for window perimeters, floating toolbars, docks, tab lenses, slider thumbs, and photo overlays.
4. **Do NOT pollute global scope**—every rule in `themes.css` must be wrapped in `@layer theme { ... }` and scoped to `.xpg-canvas[data-theme="<id>"]`.
5. **Reduced transparency & reduced motion** are handled globally in `@layer a11y` (`.sim-opaque`, `.sim-contrast`, `.sim-reduced-motion`, plus OS media queries), so avoid `!important` in `@layer theme`.

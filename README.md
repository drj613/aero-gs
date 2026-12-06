# Prism Studio (`xpg-designsystem`)

A zero-build material playground and component system workbench exploring blends of **Windows XP Luna**, **Windows 7 Aero**, and **Apple Liquid Glass**.

## Quick start

- **Open from disk:** open [index.html](index.html) directly in a browser.
- **Local dev server:** `npm run dev` (serves at `http://127.0.0.1:4173`, override with `PORT=...`).
- **Verify links & script syntax:** `npm run check`.

## Project structure

```text
├── index.html                  # Workbench entry point (loads stylesheets/scripts in cascade order)
├── assets/                     # Bundled offline wallpapers, thumbnails, and icons
├── docs/design/                # Source briefs (Windows XP, Windows 7 Aero, Liquid Glass) & theme notes
├── scripts/                    # Zero-dependency local dev server & integrity check
└── src/
    ├── styles/
    │   ├── workbench/          # studio.css, appearance.css, workbench.css
    │   ├── components/         # specimens.css, catalog.css, lens.css, export.css
    │   └── themes/             # cabinet.css, xp-glass.css, examples.css
    └── scripts/
        ├── engine/             # lens.js (SVG displacement), materials.js (19 fine controls)
        ├── themes/             # new-directions.js, xp-glass.js
        ├── components/         # specimens.js, export.js, catalog.js
        └── workbench/          # prototype.js
```

## Component examples

Use the example picker in Live preview, the expanded view, or Compare. The same HTML custom element, `<prism-specimen>`, renders in each scene and inherits that scene’s material settings.

| Example | Try it |
| --- | --- |
| Component sheet | Compare button variants, media and metric cards, form controls, a filterable table, badges, a progress bar, and dialogs. New items and undo operate on session-only sample data. |
| Export workspace | Pick a collection in the sidebar, choose a file format, type or select a destination, and set the scale. Expand the file checklist, inspect the scale tooltip, and use the review drawer to prepare a sample export plan. |
| Cards & lists | Search by collection name or medium, switch between tiles and rows, and open a collection’s detail dialog. |
| Forms & inputs | Change the library name, default layout, or image-preview switch. Apply the form and return to Cards & lists to see the result. |
| Navigation | Open a folder, follow a breadcrumb back to an ancestor, and open an asset from a leaf folder. |
| Feedback & dialogs | Check off review tasks to fill the progress bar and enable Publish handoff. Confirm, cancel, or start another review. |

Example data stays in memory for this session. Each comparison pane shows the same search, form draft, folder, review state, and export plan. The export workspace also appears at the end of the component sheet. Saved mixes store design settings independently. A link such as `?variant=xpg-herbarium&example=navigation` opens a particular theme and example.

## Directions

| Family | Direction | Default component sheet |
| --- | --- | --- |
| Three-source mixes | Spindle | An oval print mount with handoff metrics and copper controls |
| Three-source mixes | Relay | Numbered command keys beside an inset status display |
| Aero + Glass | Tidal | A sea-glass command dock beside a backed reading panel |
| Aero + Glass | Iris | An opaque gallery shelf with a glass toolbar and grid/list control |
| Aero + Glass | Ledger | A banded register inside a sapphire glass perimeter |
| XP + Glass | Hillside | Cobalt Explorer task groups with working caption controls |
| XP + Glass | Herbarium | A ruled property sheet with an olive caption spine |
| XP + Glass | Lightbox | A wide photo well, magnifying Open control and selectable filmstrip |

Hillside, Herbarium and Ledger keep a light document inside the dark shell. The other five directions have distinct dark content palettes. Arrow keys cycle through the current family outside the examples and input fields. The two-source families expose only their own source sliders.

## Mixing

The material-influence sliders keep the layout and signature controls of the chosen direction. The source percentages work independently. Each moves a set of fine controls in its own proportions. XP tends toward stronger caption color, shallower spacing, and raised buttons. Windows 7 opens the frame around a backed content area. Liquid Glass also drives edge refraction, magnification and press response. Each direction has its own starting values. Lightbox starts with a 12 px edge bend and 24% magnification. Ledger starts with a 5 px bend and 4% magnification.

| Group | Fine controls |
| --- | --- |
| Surface | Frame opacity, content backing, backdrop blur, accent tint |
| Lighting | Crown highlight, rim light, button bevel, shadow depth |
| Shape | Window corners, button corners, frame width, control size |
| Lens | Edge refraction, magnification, press response |
| Type & space | Content inset, item spacing, title size, title weight |

A manual adjustment travels with the source mix. Moving a source changes each fine control relative to its authored starting value. Values stop at their displayed limits. Use the reset arrow beside a fine control to clear its adjustment or the mixer’s Reset button to restore the direction.

Each direction has its own draft. Save mix keeps a named copy of the macro values, fine adjustments, and accent in this browser. Existing three-slider saves open with fine values derived from their original macro settings. Copy recipe includes all 19 resolved values, the accent, and the appearance. Unsaved edits last until reload. The preset values and per-source influences are in [materials.js](src/scripts/engine/materials.js), [prototype.js](src/scripts/workbench/prototype.js), [new-directions.js](src/scripts/themes/new-directions.js), and [xp-glass.js](src/scripts/themes/xp-glass.js).

## Comparing appearances

Appearance follows the OS in System mode. Light and Dark pin the workbench to your choice. The browser remembers that preference separately from saved mixes. Every direction has a dark material palette.

Compare places two directions or saved mixes side by side. Select the same mix on both sides to compare appearances, or use different mixes to compare tuning. The Component sheet uses one fixed order in Compare. Choose **Compare section** to isolate the same group on both sides. Each pane has its own Light or Dark selector and an expandable fine-settings readout.

The Open control on the photo card magnifies a registered copy of the same image. An SVG displacement map bends its edge. Hold the Image height slider to see the fill and ticks through its thumb. The tab selection clips the active lettering as it moves. Arrow keys select a tab immediately.

These controls draw on the [Liquid Glass UI specimens](https://liquidglass.onemorethink.dev/docs). Dark mode brightens the rim. Reduced motion removes the spring transitions. Supported reduced-transparency and increased-contrast preferences give the lens a solid face.

## Design-language specifications

Each brief describes the native interface and links to examples from its designers.

- [Windows XP Luna](docs/design/windows-xp.md) follows the use of color from the Start menu down to the rim of a button, with the original type, icon, and control specifications.
- [Windows 7 Aero](docs/design/windows-7.md) describes how the translucent window frame surrounds an opaque workspace and how taskbar buttons reveal the windows behind them.
- [Apple Liquid Glass](docs/design/liquid-glass.md) traces how controls take their appearance from the content beneath them and change shape as people navigate.

The [theme design notes](docs/design/new-themes.md) cover the eight current sheets and explain where earlier directions were merged.

## Artwork

The Hillside wallpaper and Field studies thumbnail use a new generated overhead photograph of planting rows and a gravel track. The collection also includes procedural contour maps, cut-paper arches, signal traces, and generated glass studies. All artwork is bundled for offline use.

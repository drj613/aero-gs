# XPG

A small CSS component kit and an interactive theme studio. The four themes share the same HTML and each has a light and a dark appearance.

## Use it on your page

Copy [xpg.css](xpg.css) into your project. It includes all four themes, uses system fonts, and needs no JavaScript, build step, or companion stylesheets.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My project</title>
    <link rel="stylesheet" href="xpg.css">
  </head>
  <body>
    <section class="xpg-canvas" data-theme="iris" data-appearance="light">
      <form class="xpg-card">
        <label class="xpg-field">
          Project name
          <input class="xpg-input" name="project" required>
        </label>
        <div class="xpg-row">
          <button class="xpg-btn xpg-btn-primary" type="submit">Create</button>
          <button class="xpg-btn xpg-btn-ghost" type="reset">Clear</button>
        </div>
      </form>
    </section>
  </body>
</html>
```

Put `xpg-canvas` on a whole page or an individual section. Set `data-appearance` to `light` (the default) or `dark`. Add `data-backdrop="theme"` for a decorative gradient behind your panels.

| Theme | `data-theme` | Appearance |
| --- | --- | --- |
| Iris | `iris` | Soft violet glass, rounded controls, plum shadows |
| Glacier Prism | `glacier-prism` | Blue glass frames, reflected highlights, pill buttons |
| Glacier Hall | `glacier-hall` | Frosted steel, teal accents, slim bevels |
| Hillside | `hillside` | Cobalt title bars, ivory panels, segmented progress bars |

To customize a canvas, set CSS properties on it, for example `style="--t-accent: #126b79; --t-control-height: 40px"`. The [theme contract](docs/THEME_CONTRACT.md) lists the controls and units.

## Browse and copy components

Open [index.html](index.html) directly, or run `npm run dev` and visit [the local studio](http://127.0.0.1:4173). The server accepts a `PORT` environment variable.

1. Pick a theme in **Components**. Switch the appearance, try an accent swatch, or open **Customize** to adjust the material and geometry.
2. Choose a component from the sidebar, or open its **View HTML** button. **Copy HTML** includes the selected theme, appearance, and any changes to the defaults. Both the preview and the snippet use the same markup.
3. Link the stylesheet once. **Download CSS** saves the full kit when the studio is served over HTTP. When opening the studio from disk, **Use theme** shows how to use the local file.

| Component | Main classes and options |
| --- | --- |
| Buttons | Start with `xpg-btn`. Add `xpg-btn-primary`, `xpg-btn-outline`, `xpg-btn-ghost` or `xpg-btn-danger`. Use `xpg-btn-sm` and `xpg-btn-lg` for sizes. Wrap a group in `xpg-join`. |
| Media card | `xpg-photo-card` wraps an image and caption. Replace both image URLs in the example or copy [alpine.jpg](assets/alpine.jpg) into your assets folder. |
| Form fields | `xpg-field` groups a label, `xpg-input` or `xpg-select`, and optional help text. Inputs and textareas support `aria-invalid` and native validation. |
| Selection controls | Use `xpg-checkbox`, `xpg-radio`, `xpg-switch`, or `xpg-range` on native inputs. |
| Badges and alerts | `xpg-badge` and `xpg-alert` accept `data-tone` values of `info`, `success`, `warning`, and `danger`. |
| Segmented controls | `xpg-segments` styles a fieldset of labeled radio inputs. Use a distinct name for each group. |
| Progress | Apply `xpg-progress` to a native `progress` element with `value` and `max`. |
| Accordion | Use `xpg-disclosure` on `details` elements. A shared `name` keeps one item open at a time. |
| Table | Wrap `xpg-table` in `xpg-table-wrap` for horizontal scrolling. Use `is-selected` on the active row. |
| Dialog | `xpg-dialog` wraps `xpg-dialog-inner`. The sample uses native `commandfor` and `command`. On browsers without those attributes, call `showModal()` from a click handler. |

Use `xpg-stack` for vertical spacing, `xpg-row` for wrapping rows, and `xpg-panel` with `xpg-panel-head` and `xpg-panel-body` for framed sections.

## Test a design

- **Pages** previews eleven sample screens, including a dashboard, inbox, checkout, and sign-in form. Try `?view=pages&page=clients&layout=all`.
- **Matrix** displays interaction states. **Specimen** places the same controls in a complete app shell.
- **Light × Dark** shows both appearances together. **Compare** puts two independently selected themes side by side.
- **Tokens & WCAG** measures six foreground and background pairs. Check text over gradients and photographs in context as well.
- **Customize** includes the Material Lab, accessibility simulations, and snapshots saved in this browser. **Export** provides CSS overrides to load after the kit or design tokens in JSON.

Use `[` and `]` to cycle through themes. A URL such as `?theme=glacier-hall&mode=dark&component=selection` opens a specific example.

## Development

Use Node.js 18 or newer. The studio reads the source files directly.

- Edit components in [components.css](src/styles/components.css), theme defaults in [themes.js](src/themes/themes.js), and theme styles in [themes.css](src/themes/themes.css).
- Edit live HTML examples in [catalog.js](src/studio/catalog.js). Keep studio layout and presentation in [catalog.css](src/styles/catalog.css) and [workbench.css](src/styles/workbench.css).
- Run `npm run build:css` after changing the kit. Commit the generated [xpg.css](xpg.css) alongside its sources so it works directly from disk.
- Run `npm run check` to verify references, JavaScript syntax, and that the standalone stylesheet matches the sources.

(function () {
  const X = window.XPG;
  const { esc, icon } = X;

  Object.assign(X.ICONS, {
    panel: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',
    tune: '<path d="M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="10" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
    code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
    cursor: '<path d="m4 3 16 8-7 2-3 7zM14 14l6 6"/>',
    field: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 9v6M6 9h4m-4 6h4m3-3h4"/>',
    toggle: '<rect x="2" y="6" width="20" height="12" rx="6"/><circle cx="15.5" cy="12" r="2.8"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 9v11"/>',
    moon: '<path d="M20.5 13.5A9 9 0 0 1 10.5 3a9 9 0 1 0 10 10.5Z"/>',
    arrowUpRight: '<path d="M5 19 19 5M6 5h13v13"/>',
    alignLeft: '<path d="M4 5h16M4 10h10M4 15h16M4 20h9"/>',
    alignCenter: '<path d="M4 5h16M7 10h10M4 15h16M7 20h10"/>',
    alignRight: '<path d="M4 5h16M10 10h10M4 15h16M11 20h9"/>',
    gauge: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M6 12h8"/>'
  });

  const examples = [
    {
      id: 'buttons', name: 'Buttons', icon: 'cursor',
      html: `<div class="xpg-stack">
  <div class="xpg-row">
    <button type="button" class="xpg-btn xpg-btn-primary">${icon('plus')} Create</button>
    <button type="button" class="xpg-btn">Secondary</button>
    <button type="button" class="xpg-btn xpg-btn-outline">Outline</button>
    <button type="button" class="xpg-btn xpg-btn-ghost">Ghost</button>
  </div>
  <div class="xpg-row">
    <button type="button" class="xpg-btn xpg-btn-sm">Small</button>
    <button type="button" class="xpg-btn">Medium</button>
    <button type="button" class="xpg-btn xpg-btn-lg">Large</button>
    <button type="button" class="xpg-btn" disabled>Disabled</button>
  </div>
  <div class="xpg-row">
    <div class="xpg-join" role="group" aria-label="Text alignment">
      <button type="button" class="xpg-btn xpg-btn-icon" aria-label="Align left">${icon('alignLeft')}</button>
      <button type="button" class="xpg-btn xpg-btn-icon" aria-label="Align center">${icon('alignCenter')}</button>
      <button type="button" class="xpg-btn xpg-btn-icon" aria-label="Align right">${icon('alignRight')}</button>
    </div>
    <button type="button" class="xpg-btn xpg-btn-danger">${icon('trash')} Delete</button>
    <button type="button" class="xpg-btn xpg-btn-primary xpg-btn-orb" aria-label="Play">${icon('play')}</button>
  </div>
</div>`
    },
    {
      id: 'card', name: 'Media card', icon: 'image',
      html: `<figure class="xpg-photo-card">
  <img src="assets/alpine.jpg" alt="Sunrise over an alpine lake and jagged peaks">
  <figcaption>
    <span>Alpine glow<small>Dolomites, Italy</small></span>
    <a class="xpg-btn" href="assets/alpine.jpg" target="_blank" rel="noopener">Open ${icon('arrowUpRight')}</a>
  </figcaption>
</figure>`
    },
    {
      id: 'forms', name: 'Form fields', icon: 'field',
      html: `<div class="xpg-stack">
  <label class="xpg-field">Email address
    <input class="xpg-input" type="email" name="email" placeholder="you@example.com" autocomplete="email">
  </label>
  <label class="xpg-field">Role
    <select class="xpg-select" name="role">
      <option>Designer</option>
      <option>Developer</option>
      <option>Editor</option>
    </select>
  </label>
  <label class="xpg-field">Message
    <textarea class="xpg-input" name="message" placeholder="Write a note…" rows="2"></textarea>
  </label>
</div>`
    },
    {
      id: 'selection', name: 'Selection controls', icon: 'toggle',
      html: `<div class="xpg-stack">
  <div class="xpg-row">
    <label class="xpg-check-label"><input class="xpg-checkbox" type="checkbox" checked> Checked</label>
    <label class="xpg-check-label"><input class="xpg-checkbox" type="checkbox"> Unchecked</label>
    <label class="xpg-check-label"><input class="xpg-checkbox" type="checkbox" disabled> Disabled</label>
  </div>
  <div class="xpg-row">
    <label class="xpg-check-label"><input class="xpg-radio" type="radio" name="plan" value="free" checked> Free</label>
    <label class="xpg-check-label"><input class="xpg-radio" type="radio" name="plan" value="pro"> Pro</label>
    <label class="xpg-check-label"><input class="xpg-radio" type="radio" name="plan" value="team"> Team</label>
  </div>
  <div class="xpg-row">
    <label class="xpg-check-label"><input class="xpg-switch" role="switch" type="checkbox" checked> Notifications</label>
    <label class="xpg-check-label"><input class="xpg-switch" role="switch" type="checkbox"> Auto-save</label>
  </div>
  <label class="xpg-field">Volume
    <input class="xpg-range" type="range" min="0" max="100" value="65">
  </label>
</div>`
    },
    {
      id: 'status', name: 'Badges & alerts', icon: 'tag',
      html: `<div class="xpg-stack">
  <div class="xpg-row">
    <span class="xpg-badge">Draft</span>
    <span class="xpg-badge" data-tone="info">New</span>
    <span class="xpg-badge" data-tone="success">Approved</span>
    <span class="xpg-badge" data-tone="warning">Pending</span>
    <span class="xpg-badge" data-tone="danger">Failed</span>
  </div>
  <div class="xpg-alert" data-tone="success" role="status">${icon('checkCircle')} Your changes have been saved.</div>
  <div class="xpg-alert" data-tone="warning" role="status">${icon('info')} Your trial ends in three days.</div>
</div>`
    },
    {
      id: 'segments', name: 'Segmented controls', icon: 'panel',
      html: `<div class="xpg-stack">
  <fieldset class="xpg-segments" aria-label="Time period">
    <label><input type="radio" name="period" value="day">Day</label>
    <label><input type="radio" name="period" value="week" checked>Week</label>
    <label><input type="radio" name="period" value="month">Month</label>
  </fieldset>
  <fieldset class="xpg-segments" aria-label="Display">
    <label><input type="radio" name="display" value="grid" checked>${icon('grid')}Grid</label>
    <label><input type="radio" name="display" value="list">${icon('list')}List</label>
  </fieldset>
</div>`
    },
    {
      id: 'progress', name: 'Progress', icon: 'gauge',
      html: `<div class="xpg-stack">
  <label class="xpg-field">Uploading · 68%
    <progress class="xpg-progress" value="68" max="100">68%</progress>
  </label>
  <label class="xpg-field">Processing · 32%
    <progress class="xpg-progress" value="32" max="100">32%</progress>
  </label>
</div>`
    },
    {
      id: 'disclosure', name: 'Accordion', icon: 'list',
      html: `<div class="xpg-stack">
  <details class="xpg-disclosure" name="faq" open>
    <summary>How do I switch themes?</summary>
    <p>Set data-theme on the canvas. Each canvas can use its own theme.</p>
  </details>
  <details class="xpg-disclosure" name="faq">
    <summary>Can I change the accent?</summary>
    <p>Set the --t-accent CSS property on the canvas to your preferred color.</p>
  </details>
</div>`
    },
    {
      id: 'table', name: 'Table', icon: 'table',
      html: `<div class="xpg-table-wrap">
  <table class="xpg-table" aria-label="Files">
    <thead>
      <tr><th>Name</th><th>Size</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><td>Alpine.jpg</td><td>2.3 MB</td><td><span class="xpg-badge" data-tone="ready">Ready</span></td></tr>
      <tr class="is-selected"><td>Brand kit.zip</td><td>6.2 MB</td><td><span class="xpg-badge" data-tone="review">In review</span></td></tr>
      <tr><td>Notes.md</td><td>20 KB</td><td><span class="xpg-badge">Draft</span></td></tr>
    </tbody>
  </table>
</div>`
    },
    {
      id: 'dialog', name: 'Dialog', icon: 'layers',
      html: `<button type="button" class="xpg-btn xpg-btn-default" commandfor="save-dialog" command="show-modal">Open dialog</button>
<dialog class="xpg-dialog" id="save-dialog" aria-labelledby="save-title">
  <form method="dialog" class="xpg-dialog-inner">
    <h3 id="save-title">Save your changes?</h3>
    <p>You can keep editing after saving.</p>
    <div class="xpg-row">
      <button class="xpg-btn" value="cancel">Cancel</button>
      <button class="xpg-btn xpg-btn-primary" value="save">Save changes</button>
    </div>
  </form>
</dialog>`
    }
  ];

  function navigation(activeId) {
    const links = [{ id: 'all', name: 'All components', icon: 'grid' }, ...examples];
    return `<h2 class="rail-title">Components</h2>${links.map(item =>
      `<button type="button" class="side-link" data-component="${item.id}" aria-current="${item.id === activeId ? 'page' : 'false'}">${icon(item.icon)}${item.name}</button>`
    ).join('')}`;
  }

  function render(theme, mode, draft, activeId, backdrop) {
    const active = examples.find(item => item.id === activeId);
    const list = active ? [active] : examples;
    const modeChoice = (value, label, glyph) => `<button type="button" data-mode="${value}" aria-pressed="${mode === value}">${icon(glyph)}${label}</button>`;
    return `<div class="catalog xpg-canvas" data-theme="${theme.id}" data-appearance="${mode}" data-icon-style="${theme.capabilities.iconStyle}" data-backdrop="${backdrop}" style="${X.buildInlineStyle(theme, draft.tuning, draft.accent)}">
      <div class="catalog-content">
        <div class="catalog-heading">
          <div><h1>${esc(theme.name)}</h1><p>${esc(theme.tagline)}</p></div>
          <div class="catalog-settings">
            <div class="catalog-swatches" role="group" aria-label="Accent color">
              ${theme.swatches.map(hex => `<button type="button" style="--sample:${hex}" data-catalog-accent="${hex}" aria-label="Accent ${hex}" title="${hex}" aria-pressed="${hex === (draft.accent || theme.accent)}">${icon('check')}</button>`).join('')}
            </div>
            <div class="catalog-modes" role="group" aria-label="Appearance">${modeChoice('light', 'Light', 'sun')}${modeChoice('dark', 'Dark', 'moon')}</div>
          </div>
        </div>
        <div data-group="${activeId}" class="catalog-grid${active ? ' is-single' : ''}">
          ${list.map(item => `<section class="xpg-panel" data-example="${item.id}" aria-labelledby="title-${item.id}">
            <div class="xpg-panel-head">
              <h2 id="title-${item.id}">${item.name}</h2>
              <button type="button" class="example-code" data-source="${item.id}" aria-label="View ${item.name} HTML" title="View HTML">${icon('code')}</button>
            </div>
            <div class="xpg-panel-body">${item.html}</div>
          </section>`).join('')}
          ${active ? `<section class="xpg-panel example-source"><div class="xpg-panel-head">HTML<button type="button" class="example-code" data-copy="${active.id}" aria-label="Copy HTML" title="Copy HTML">${icon('copy')}</button></div>
            <pre><code>${esc(source(active.id, theme, mode, draft))}</code></pre></section>` : ''}
        </div>
      </div>
    </div>`;
  }

  function source(id, theme, mode, draft) {
    const example = examples.find(item => item.id === id);
    const html = example?.html || `<div class="xpg-card">
  <h3>Welcome</h3>
  <label class="xpg-field">Email
    <input class="xpg-input" type="email" placeholder="you@example.com">
  </label>
  <div class="xpg-row">
    <button type="button" class="xpg-btn xpg-btn-primary">Continue</button>
  </div>
</div>`;
    const defaults = new Map(X.materialTokens(theme));
    const overrides = X.materialTokens(theme, draft.tuning, draft.accent)
      .filter(([name, value]) => defaults.get(name) !== value)
      .map(([name, value]) => `${name}: ${value}`).join('; ');
    const style = overrides ? ` style="${esc(overrides)}"` : '';
    return `<section class="xpg-canvas" data-theme="${theme.id}" data-appearance="${mode}"${style}>
${html.split('\n').map(line => '  ' + line).join('\n')}
</section>`;
  }

  X.catalog = { examples, navigation, render, source };
})();

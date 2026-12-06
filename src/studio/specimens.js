(function () {
  const ICONS = {
    layers: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    folder: '<path d="M3 6a1.5 1.5 0 0 1 1.5-1.5h5.2l2 2.5H19.5A1.5 1.5 0 0 1 21 8.5v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/>',
    play: '<path d="M8 6.5v11l9.5-5.5z" fill="currentColor" stroke="none"/>',
    prev: '<path d="m14.5 6-6 6 6 6"/>',
    next: '<path d="m9.5 6 6 6-6 6"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.7 6.8 19.5l1-5.8-4.3-4.1 5.9-.8z"/>',
    download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7m-8 0 1 12.5h8L17 7"/>',
    min: '<path d="M4 13h16"/>',
    max: '<rect x="4" y="4" width="16" height="16" rx="1.5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };

  function icon(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  const SAMPLE_ITEMS = [
    { id: 'field', name: 'Field studies', medium: 'Photography', status: 'Ready', tone: 'ready', art: 'meadow', size: '4.2 MB' },
    { id: 'glass', name: 'Glass studies', medium: 'Material', status: 'In review', tone: 'review', art: 'facet', size: '2.8 MB' },
    { id: 'signal', name: 'Signal traces', medium: 'Graphics', status: 'Ready', tone: 'ready', art: 'relay', size: '1.9 MB' },
    { id: 'contour', name: 'Contour atlas', medium: 'Cartography', status: 'Draft', tone: 'draft', art: 'meridian', size: '3.4 MB' }
  ];

  // Shared interactive demo state across panes (so Light×Dark Split & Compare stay in sync)
  const demoState = {
    selectedRow: 'field',
    activeTab: 0,
    sliderValue: 64,
    progressValue: 72,
    switchOn: true,
    checked: { a: true, b: false },
    radio: 'standard',
    search: '',
    collapsed: false,
    navPlace: 'Library'
  };

  function captionMarkup(theme, title, subtitle) {
    const caps = theme.capabilities;
    const controls = caps.windowControls
      ? `<span class="xpg-caption-controls">
          <button type="button" class="xpg-win-btn" data-win="collapse" aria-label="Minimize window">${icon('min')}</button>
          <button type="button" class="xpg-win-btn" data-win="max" aria-label="Maximize window">${icon('max')}</button>
          <button type="button" class="xpg-win-btn" data-win="close" aria-label="Close window">${icon('close')}</button>
        </span>`
      : '';
    return `<header class="xpg-caption">
      <span class="xpg-caption-icon xpg-icon-chip">${icon('layers')}</span>
      <span class="xpg-caption-title">${window.XPG.esc(title)}</span>
      <span class="xpg-caption-meta">${window.XPG.esc(subtitle)}</span>
      ${controls}
    </header>`;
  }

  function footerStripMarkup(theme) {
    if (!theme.capabilities.glassFooterStrip) return '';
    return `<footer class="xpg-footer-strip">
      <span>4 items · 1 selected</span>
      <span style="display:inline-flex;gap:6px;align-items:center">
        <button type="button" class="xpg-btn xpg-btn-orb" aria-label="Previous item">${icon('prev')}</button>
        <button type="button" class="xpg-btn xpg-btn-orb xpg-btn-primary" aria-label="Play preview">${icon('play')}</button>
        <button type="button" class="xpg-btn xpg-btn-orb" aria-label="Next item">${icon('next')}</button>
      </span>
      <span>100%</span>
    </footer>`;
  }

  function renderMatrixBody(theme) {
    const selected = SAMPLE_ITEMS.find(i => i.id === demoState.selectedRow) || SAMPLE_ITEMS[0];
    const tabLabels = ['Details', 'Materials', 'Activity'];
    const frac = ((demoState.sliderValue - 20) / 80).toFixed(3);
    const wrapField = (legend, inner) => theme.capabilities.groupedFieldsets
      ? `<fieldset class="xpg-fieldset"><legend>${legend}</legend>${inner}</fieldset>`
      : `<div class="xpg-card"><h4>${legend}</h4>${inner}</div>`;

    return `
      <!-- 1. Button & Glossy Orb State Matrix -->
      <div class="xpg-card" data-section="buttons">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <h4>Buttons &amp; State Matrix</h4>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:11.5px;color:var(--xpg-ink-muted)">Glossy orbs:</span>
            <button type="button" class="xpg-btn xpg-btn-orb" title="Previous">${icon('prev')}</button>
            <button type="button" class="xpg-btn xpg-btn-orb xpg-btn-primary" title="Play">${icon('play')}</button>
            <button type="button" class="xpg-btn xpg-btn-orb" title="Favorite">${icon('star')}</button>
            <button type="button" class="xpg-btn xpg-btn-orb" title="Next">${icon('next')}</button>
          </div>
        </div>
        <div style="overflow-x:auto">
          <table class="state-table">
            <thead>
              <tr><th>Variant</th><th>Rest</th><th>Hover</th><th>Active</th><th>Focus</th><th>Disabled</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Primary</td>
                <td><button type="button" class="xpg-btn xpg-btn-primary">${icon('plus')} Create</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-primary is-hover">${icon('plus')} Create</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-primary is-active">${icon('plus')} Create</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-primary is-focus">${icon('plus')} Create</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-primary" disabled>${icon('plus')} Create</button></td>
              </tr>
              <tr>
                <td>Default (Enter)</td>
                <td><button type="button" class="xpg-btn xpg-btn-default">OK</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-default is-hover">OK</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-default is-active">OK</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-default is-focus">OK</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-default" disabled>OK</button></td>
              </tr>
              <tr>
                <td>Standard</td>
                <td><button type="button" class="xpg-btn">Inspect</button></td>
                <td><button type="button" class="xpg-btn is-hover">Inspect</button></td>
                <td><button type="button" class="xpg-btn is-active">Inspect</button></td>
                <td><button type="button" class="xpg-btn is-focus">Inspect</button></td>
                <td><button type="button" class="xpg-btn" disabled>Inspect</button></td>
              </tr>
              <tr>
                <td>Danger / Ghost</td>
                <td><button type="button" class="xpg-btn xpg-btn-danger">${icon('trash')} Remove</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-danger is-hover">${icon('trash')} Remove</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-ghost is-active">Cancel</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-ghost is-focus">Cancel</button></td>
                <td><button type="button" class="xpg-btn xpg-btn-ghost" disabled>Undo</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 2. Micro-Controls & Inputs -->
      <div class="matrix-grid" data-section="controls">
        ${wrapField('Inputs &amp; Selection', `
          <div style="display:grid;gap:10px">
            <label style="display:grid;gap:4px;font-size:12px;font-weight:600">
              Search collection
              <input class="xpg-input" type="search" data-demo="search" value="${window.XPG.esc(demoState.search)}" placeholder="Filter by title or medium…">
            </label>
            <label style="display:grid;gap:4px;font-size:12px;font-weight:600">
              Export format
              <select class="xpg-select">
                <option>PNG — Lossless</option>
                <option>WebP — Adaptive</option>
                <option>SVG — Vector tokens</option>
              </select>
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:12px;padding-top:2px">
              <label class="xpg-check-label"><input type="checkbox" class="xpg-checkbox" data-demo-check="a" ${demoState.checked.a ? 'checked' : ''}> Checked</label>
              <label class="xpg-check-label"><input type="checkbox" class="xpg-checkbox" data-demo-check="b" ${demoState.checked.b ? 'checked' : ''}> Unchecked</label>
              <label class="xpg-check-label"><input type="checkbox" class="xpg-checkbox" data-indeterminate="true"> Mixed</label>
              <label class="xpg-check-label"><input type="checkbox" class="xpg-checkbox" checked disabled> Disabled</label>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:12px">
              <label class="xpg-check-label"><input type="radio" class="xpg-radio" name="xpg-r-${theme.id}" value="standard" data-demo-radio ${demoState.radio === 'standard' ? 'checked' : ''}> Standard</label>
              <label class="xpg-check-label"><input type="radio" class="xpg-radio" name="xpg-r-${theme.id}" value="clear" data-demo-radio ${demoState.radio === 'clear' ? 'checked' : ''}> Clear glass</label>
              <label class="xpg-check-label"><input type="checkbox" role="switch" class="xpg-switch" data-demo-switch ${demoState.switchOn ? 'checked' : ''}> Adaptive rim</label>
            </div>
          </div>
        `)}

        ${wrapField('Optics, Tabs &amp; Progress', `
          <div style="display:grid;gap:12px">
            <div class="xpg-tabs" role="tablist" style="--tab-index:${demoState.activeTab};--tab-count:3">
              ${tabLabels.map((lbl, idx) => `<button type="button" class="xpg-tab" role="tab" data-demo-tab="${idx}" aria-selected="${demoState.activeTab === idx}">${lbl}</button>`).join('')}
              <span class="xpg-tab-lens" aria-hidden="true"></span>
            </div>
            <label style="display:grid;gap:4px;font-size:12px;font-weight:600">
              <span style="display:flex;justify-content:space-between">Lens scale <span style="font-family:var(--xpg-font-mono)">${demoState.sliderValue}%</span></span>
              <span class="xpg-slider-wrap" style="--frac:${frac}">
                <span class="xpg-slider-track"><span class="xpg-slider-thumb"></span></span>
                <input type="range" min="20" max="100" value="${demoState.sliderValue}" data-demo-slider aria-label="Lens scale">
              </span>
            </label>
            <div style="display:grid;gap:5px">
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600">
                <span>Build progress</span>
                <span style="font-family:var(--xpg-font-mono)">${demoState.progressValue}%</span>
              </div>
              <div class="xpg-progress" role="progressbar" aria-valuenow="${demoState.progressValue}" aria-valuemin="0" aria-valuemax="100">
                <div class="xpg-progress-fill" style="--progress:${demoState.progressValue}%"></div>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
              <span class="xpg-badge" data-tone="ready"><i></i>Ready</span>
              <span class="xpg-badge" data-tone="review"><i></i>In review</span>
              <span class="xpg-badge" data-tone="draft"><i></i>Draft</span>
              <button type="button" class="xpg-btn" style="margin-left:auto" data-open-dialog>Open modal</button>
            </div>
          </div>
        `)}
      </div>

      <!-- 3. Cards, Photo Refraction Lens & Data Table -->
      <div class="matrix-grid" data-section="data">
        <div class="xpg-card">
          <h4>Refracting Media Lens &amp; Metric</h4>
          <div class="xpg-optic-photo">
            <img src="assets/${selected.art}.jpg" alt="${window.XPG.esc(selected.name)}">
            <span class="xpg-photo-lens">
              <span class="xpg-photo-filter" aria-hidden="true">
                <span class="xpg-photo-sample"><img src="assets/${selected.art}.jpg" alt=""></span>
              </span>
              <button type="button" class="xpg-photo-action" data-open-dialog>Open ${icon('next')}</button>
            </span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <div class="xpg-card xpg-metric-card" style="padding:10px">
              <span style="font-size:11.5px;color:var(--xpg-ink-muted)">Ready items</span>
              <span class="xpg-metric-value">12<span style="font-size:13px;font-weight:500;color:var(--xpg-ink-muted)"> / 16</span></span>
            </div>
            <div class="xpg-card" style="padding:10px;justify-content:center">
              <strong style="font-size:13px">${window.XPG.esc(selected.name)}</strong>
              <span style="font-size:11.5px;color:var(--xpg-ink-muted)">${window.XPG.esc(selected.medium)} · ${selected.size}</span>
            </div>
          </div>
        </div>

        <div class="xpg-card" style="gap:10px">
          <h4>Selectable Table &amp; Feedback</h4>
          <div class="xpg-table-wrap">
            <table class="xpg-table">
              <thead><tr><th>Collection</th><th>Medium</th><th>Status</th></tr></thead>
              <tbody>
                ${SAMPLE_ITEMS.map(item => `
                  <tr data-demo-row="${item.id}" class="${demoState.selectedRow === item.id ? 'is-selected' : ''}">
                    <td><strong>${window.XPG.esc(item.name)}</strong></td>
                    <td>${window.XPG.esc(item.medium)}</td>
                    <td><span class="xpg-badge" data-tone="${item.tone}"><i></i>${item.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="xpg-alert" role="status">
            ${icon('check')}
            <span>Selected <strong>${window.XPG.esc(selected.name)}</strong> — ready for token handoff.</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderAppBody(theme) {
    const selected = SAMPLE_ITEMS.find(i => i.id === demoState.selectedRow) || SAMPLE_ITEMS[0];
    const places = ['Library', 'Photography', 'Materials', 'Archive'];
    return `
      <div class="xpg-toolbar is-glass">
        <button type="button" class="xpg-btn xpg-btn-orb" aria-label="Back">${icon('prev')}</button>
        <button type="button" class="xpg-btn xpg-btn-orb" aria-label="Forward">${icon('next')}</button>
        <nav class="xpg-breadcrumbs" aria-label="Path" style="flex:1">
          <button type="button">Workspace</button>
          <span aria-hidden="true">/</span>
          <button type="button">${window.XPG.esc(demoState.navPlace)}</button>
          <span aria-hidden="true">/</span>
          <strong>${window.XPG.esc(selected.name)}</strong>
        </nav>
        <button type="button" class="xpg-btn xpg-btn-primary" data-open-dialog>${icon('download')} Export</button>
      </div>
      <div class="app-layout">
        <aside class="xpg-sidebar">
          <div class="xpg-task-group">
            <div class="xpg-task-head">Places</div>
            <div class="xpg-task-list">
              ${places.map(p => `<button type="button" class="xpg-nav-item" data-demo-place="${p}" ${demoState.navPlace === p ? 'aria-current="page"' : ''}>${icon('folder')} ${p}</button>`).join('')}
            </div>
          </div>
          <div class="xpg-task-group">
            <div class="xpg-task-head">Quick Actions</div>
            <div class="xpg-task-list">
              <button type="button" class="xpg-nav-item" data-open-dialog>${icon('plus')} New specimen</button>
              <button type="button" class="xpg-nav-item">${icon('star')} Pin selected</button>
            </div>
          </div>
        </aside>
        <div style="display:grid;gap:var(--t-spacing);min-width:0">
          <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:var(--t-spacing)">
            <div class="xpg-optic-photo" style="height:156px">
              <img src="assets/${selected.art}.jpg" alt="${window.XPG.esc(selected.name)}">
              <span class="xpg-photo-lens">
                <span class="xpg-photo-filter" aria-hidden="true">
                  <span class="xpg-photo-sample"><img src="assets/${selected.art}.jpg" alt=""></span>
                </span>
                <button type="button" class="xpg-photo-action" data-open-dialog>Inspect ${icon('next')}</button>
              </span>
            </div>
            <div class="xpg-card" style="justify-content:space-between">
              <div style="display:grid;gap:4px">
                <span class="xpg-badge" data-tone="${selected.tone}" style="width:fit-content"><i></i>${selected.status}</span>
                <h3>${window.XPG.esc(selected.name)}</h3>
                <p style="font-size:12.5px;color:var(--xpg-ink-muted)">${window.XPG.esc(selected.medium)} collection · ${selected.size}</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button type="button" class="xpg-btn xpg-btn-default">Open</button>
                <button type="button" class="xpg-btn xpg-btn-orb xpg-btn-primary" aria-label="Play slideshow">${icon('play')}</button>
              </div>
            </div>
          </div>
          <div class="xpg-table-wrap">
            <table class="xpg-table">
              <thead><tr><th>Name</th><th>Medium</th><th>Size</th><th>Status</th></tr></thead>
              <tbody>
                ${SAMPLE_ITEMS.map(item => `
                  <tr data-demo-row="${item.id}" class="${demoState.selectedRow === item.id ? 'is-selected' : ''}">
                    <td><strong>${window.XPG.esc(item.name)}</strong></td>
                    <td>${window.XPG.esc(item.medium)}</td>
                    <td style="font-family:var(--xpg-font-mono)">${item.size}</td>
                    <td><span class="xpg-badge" data-tone="${item.tone}"><i></i>${item.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderCanvas(theme, { mode = 'light', view = 'matrix', tuning = {}, accent = null, backdrop = 'theme' }) {
    const style = window.XPG.buildInlineStyle(theme, tuning, accent);
    const body = view === 'app' ? renderAppBody(theme) : renderMatrixBody(theme);
    const subtitle = view === 'app' ? 'Asset Studio' : 'Component Matrix';
    const bdAttr = backdrop && backdrop !== 'theme' ? ` data-backdrop="${window.XPG.esc(backdrop)}"` : '';
    return `
      <div class="xpg-canvas" data-theme="${window.XPG.esc(theme.id)}" data-appearance="${mode}" data-icon-style="${theme.capabilities.iconStyle}"${bdAttr} style="${style}">
        <article class="xpg-window" data-caption-style="${theme.capabilities.captionStyle}" data-collapsed="${demoState.collapsed}">
          ${captionMarkup(theme, theme.name, subtitle)}
          <div class="xpg-window-body">${body}</div>
          ${footerStripMarkup(theme)}
        </article>
      </div>
    `;
  }

  function hydrateCanvas(rootEl, rerenderFn) {
    rootEl.querySelectorAll('[data-indeterminate="true"]').forEach(cb => { cb.indeterminate = true; });
    rootEl.addEventListener('click', event => {
      const winBtn = event.target.closest('[data-win]');
      if (winBtn) {
        if (winBtn.dataset.win === 'collapse') {
          demoState.collapsed = !demoState.collapsed;
          rerenderFn();
        }
        return;
      }
      const tab = event.target.closest('[data-demo-tab]');
      if (tab) {
        demoState.activeTab = Number(tab.dataset.demoTab);
        rerenderFn();
        return;
      }
      const row = event.target.closest('[data-demo-row]');
      if (row) {
        demoState.selectedRow = row.dataset.demoRow;
        rerenderFn();
        return;
      }
      const place = event.target.closest('[data-demo-place]');
      if (place) {
        demoState.navPlace = place.dataset.demoPlace;
        rerenderFn();
        return;
      }
      const dlgTrigger = event.target.closest('[data-open-dialog]');
      if (dlgTrigger) {
        const canvas = dlgTrigger.closest('.xpg-canvas');
        if (!canvas) return;
        const dlg = document.createElement('dialog');
        dlg.className = 'xpg-dialog';
        dlg.innerHTML = `<div class="xpg-dialog-inner">
          <h3>Publish design tokens?</h3>
          <p style="font-size:13px;color:var(--xpg-ink-muted);line-height:1.5">This modal inherits the active theme's shell glass, document backing, corner concentricity, and button grammar.</p>
          <div style="display:flex;justify-content:flex-end;gap:8px">
            <button type="button" class="xpg-btn" data-close-dlg>Cancel</button>
            <button type="button" class="xpg-btn xpg-btn-default" data-close-dlg>OK</button>
            <button type="button" class="xpg-btn xpg-btn-primary" data-close-dlg>Publish</button>
          </div>
        </div>`;
        dlg.addEventListener('click', e => { if (e.target.closest('[data-close-dlg]') || e.target === dlg) dlg.close(); });
        dlg.addEventListener('close', () => dlg.remove(), { once: true });
        canvas.appendChild(dlg);
        dlg.showModal();
      }
    });

    rootEl.addEventListener('input', event => {
      const target = event.target;
      if (target.matches('[data-demo-slider]')) {
        demoState.sliderValue = Number(target.value);
        demoState.progressValue = demoState.sliderValue;
        const wrap = target.closest('.xpg-slider-wrap');
        if (wrap) wrap.style.setProperty('--frac', ((demoState.sliderValue - 20) / 80).toFixed(3));
      } else if (target.matches('[data-demo="search"]')) {
        demoState.search = target.value;
      }
    });

    rootEl.addEventListener('change', event => {
      const target = event.target;
      if (target.matches('[data-demo-check]')) {
        demoState.checked[target.dataset.demoCheck] = target.checked;
        rerenderFn();
      } else if (target.matches('[data-demo-radio]')) {
        demoState.radio = target.value;
        rerenderFn();
      } else if (target.matches('[data-demo-switch]')) {
        demoState.switchOn = target.checked;
        rerenderFn();
      } else if (target.matches('[data-demo-slider]')) {
        rerenderFn();
      }
    });
  }

  // Real-time WCAG Contrast & Token Audit view
  function renderAuditView(theme, { mode, tuning, accent }) {
    const tokens = window.XPG.sampleThemeTokens(theme, tuning, accent, mode);
    const probeHost = document.createElement('div');
    probeHost.className = 'xpg-canvas';
    probeHost.dataset.theme = theme.id;
    probeHost.dataset.appearance = mode;
    probeHost.style.cssText = `position:fixed;left:-9999px;top:-9999px;visibility:hidden;color-scheme:${mode};` +
      window.XPG.buildInlineStyle(theme, tuning, accent);
    document.body.appendChild(probeHost);

    const baseBg = mode === 'dark' ? { r: 16, g: 22, b: 32, a: 1 } : { r: 245, g: 248, b: 252, a: 1 };
    const resolveSolid = varName => {
      const raw = window.XPG.resolveColor(`var(${varName})`, probeHost);
      if (!raw) return baseBg;
      return raw.a < 1 ? window.XPG.compositeOver(raw, baseBg) : raw;
    };

    const pairs = [
      { label: 'Body text on Surface', fg: '--xpg-ink', bg: '--xpg-surface' },
      { label: 'Muted text on Surface', fg: '--xpg-ink-muted', bg: '--xpg-surface' },
      { label: 'Primary CTA text', fg: '--xpg-ink-on-accent', bg: '--xpg-accent-fill' },
      { label: 'Selection row text', fg: '--xpg-selection-ink', bg: '--xpg-selection-bg' },
      { label: 'Caption on Shell', fg: '--xpg-ink-caption', bg: '--xpg-shell-bg' },
      { label: 'Danger button text', fg: '--xpg-danger-ink', bg: '--xpg-danger-bg' }
    ];

    const cells = pairs.map(p => {
      const bgColor = resolveSolid(p.bg);
      const fgRaw = window.XPG.resolveColor(`var(${p.fg})`, probeHost) || { r: 0, g: 0, b: 0, a: 1 };
      const fgColor = fgRaw.a < 1 ? window.XPG.compositeOver(fgRaw, bgColor) : fgRaw;
      const ratio = window.XPG.contrastRatio(fgColor, bgColor) || 1;
      const grade = ratio >= 7 ? ['AAA', 'aaa'] : ratio >= 4.5 ? ['AA', 'aa'] : ratio >= 3 ? ['AA Large', 'large'] : ['FAIL', 'fail'];
      return `<div class="contrast-cell">
        <div class="contrast-sample" style="color:rgb(${Math.round(fgColor.r)} ${Math.round(fgColor.g)} ${Math.round(fgColor.b)});background:rgb(${Math.round(bgColor.r)} ${Math.round(bgColor.g)} ${Math.round(bgColor.b)})">
          Aa Bb 123 — ${p.label}
        </div>
        <div class="contrast-meta">
          <span>${ratio.toFixed(2)}:1</span>
          <span class="wcag-pill ${grade[1]}">${grade[0]}</span>
        </div>
      </div>`;
    }).join('');

    probeHost.remove();

    const rows = window.XPG.SEMANTIC_TOKENS.map(t => {
      const val = tokens[t.name] || '—';
      const isColor = t.type === 'color' && val !== '—';
      return `<tr>
        <td class="token-code">${t.name}</td>
        <td>${t.group}</td>
        <td class="token-code">${isColor ? `<span class="swatch-chip" style="background:${window.XPG.esc(val)}"></span>` : ''}${window.XPG.esc(val)}</td>
        <td style="color:var(--ui-muted)">${t.desc}</td>
      </tr>`;
    }).join('');

    return `<div class="audit-panel">
      <section class="audit-card">
        <h3>Live WCAG Contrast Audit — ${window.XPG.esc(theme.name)} (${mode} mode)</h3>
        <div class="contrast-grid">${cells}</div>
      </section>
      <section class="audit-card">
        <h3>Resolved Semantic &amp; Typography Tokens</h3>
        <div style="overflow-x:auto">
          <table class="token-table">
            <thead><tr><th>Token</th><th>Group</th><th>Resolved Value (${mode})</th><th>Role</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    </div>`;
  }

  window.XPG.renderCanvas = renderCanvas;
  window.XPG.hydrateCanvas = hydrateCanvas;
  window.XPG.renderAuditView = renderAuditView;
})();

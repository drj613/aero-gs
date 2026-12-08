(function () {
  const $ = id => document.getElementById(id);
  const STORAGE_KEY = 'xpg-studio-v2-presets';

  const params = new URLSearchParams(location.search);
  const state = {
    activeThemeId: params.get('theme') || null,
    compareThemeId: null,
    compareLeftMode: 'light',
    compareRightMode: 'dark',
    view: ['pages', 'matrix', 'app', 'split', 'compare', 'audit'].includes(params.get('view')) ? params.get('view') : 'pages',
    mode: ['light', 'dark'].includes(params.get('mode')) ? params.get('mode') : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    backdrop: 'theme',
    familyFilter: 'all',
    inspectorTab: 'lab',
    exportFormat: 'css',
    simOpaque: false,
    simContrast: false,
    simReducedMotion: false,
    hideLeft: false,
    hideRight: false,
    drafts: {}, // themeId -> { tuning: {}, accent: null }
    savedPresets: []
  };

  try {
    const presets = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(presets)) {
      state.savedPresets = presets.filter(preset => window.XPG.getTheme(preset?.themeId));
      if (state.savedPresets.length !== presets.length) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedPresets));
      }
    }
  } catch {}

  function getActiveTheme() {
    return window.XPG.getTheme(state.activeThemeId) || window.XPG.themes[0];
  }

  function getCompareTheme() {
    return window.XPG.getTheme(state.compareThemeId) ||
      window.XPG.themes.find(t => t.id !== getActiveTheme()?.id) ||
      getActiveTheme();
  }

  function getDraft(themeId) {
    if (!state.drafts[themeId]) state.drafts[themeId] = { tuning: {}, accent: null };
    return state.drafts[themeId];
  }

  function filteredThemes() {
    return window.XPG.themes.filter(t => {
      if (state.familyFilter !== 'all' && t.family !== state.familyFilter) return false;
      return true;
    });
  }

  function syncUrl() {
    try {
      const u = new URL(location.href);
      u.searchParams.set('theme', getActiveTheme().id);
      u.searchParams.set('view', state.view);
      u.searchParams.set('mode', state.mode);
      if (state.view === 'pages') {
        u.searchParams.set('page', window.XPG.pageState.page);
        u.searchParams.set('layout', window.XPG.pageState.layout);
      } else {
        u.searchParams.delete('page');
        u.searchParams.delete('layout');
      }
      history.replaceState(null, '', u);
    } catch {}
  }

  function announce(msg) {
    const el = $('sr-status');
    if (el) el.textContent = msg;
  }

  function renderLibrary() {
    const list = filteredThemes();
    const active = getActiveTheme();
    $('theme-count').textContent = `${list.length} / ${window.XPG.themes.length}`;

    document.querySelectorAll('[data-family-filter]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.familyFilter === state.familyFilter));
    });

    $('theme-list').innerHTML = list.map(t => {
      const total = Math.max(1, t.sources.xp + t.sources.aero + t.sources.glass);
      const xpPct = Math.round((t.sources.xp / total) * 100);
      const aeroPct = Math.round((t.sources.aero / total) * 100);
      const glassPct = Math.max(0, 100 - xpPct - aeroPct);
      const swatchBg = (t.preview && t.preview[state.mode]) || `linear-gradient(135deg, ${t.accent}, #1e293b)`;
      return `<button type="button" class="theme-item" data-pick-theme="${t.id}" aria-pressed="${active?.id === t.id}">
        <div class="theme-mini-preview" style="background:${swatchBg}">
          <span class="theme-mini-pill"><span class="theme-mini-dot" style="background:${t.accent}"></span>${window.XPG.esc(t.name)}</span>
          ${t.sources.xp === 0 ? '<span class="zero-xp-pill">0% XP</span>' : ''}
        </div>
        <div class="theme-item-head">
          <span class="theme-item-name">${window.XPG.esc(t.name)}</span>
        </div>
        <div class="theme-item-tagline">${window.XPG.esc(t.tagline)}</div>
        <div class="ratio-bar" aria-hidden="true">
          ${t.sources.xp > 0 ? `<span class="ratio-xp" style="width:${xpPct}%"></span>` : ''}
          ${t.sources.aero > 0 ? `<span class="ratio-aero" style="width:${aeroPct}%"></span>` : ''}
          ${t.sources.glass > 0 ? `<span class="ratio-glass" style="width:${glassPct}%"></span>` : ''}
        </div>
        <div class="ratio-legend">
          <span>XP ${t.sources.xp} · A7 ${t.sources.aero} · LG ${t.sources.glass}</span>
          <span>${t.family === 'aero-glass' ? 'Aero+Glass' : 'Tri-Blend'}</span>
        </div>
      </button>`;
    }).join('');
  }

  function renderStage() {
    const theme = getActiveTheme();
    if (!theme) return;
    const draft = getDraft(theme.id);
    const stage = $('stage-scroll');

    document.body.classList.toggle('sim-opaque', state.simOpaque);
    document.body.classList.toggle('sim-contrast', state.simContrast);
    document.body.classList.toggle('sim-reduced-motion', state.simReducedMotion);
    document.documentElement.dataset.studioAppearance = state.mode;

    document.querySelectorAll('[data-view]').forEach(b => {
      b.setAttribute('aria-selected', String(b.dataset.view === state.view));
    });
    $('mode-select').value = state.mode;
    $('backdrop-select').value = state.backdrop;
    $('sim-opaque').setAttribute('aria-pressed', String(state.simOpaque));
    $('sim-contrast').setAttribute('aria-pressed', String(state.simContrast));
    $('sim-motion').setAttribute('aria-pressed', String(state.simReducedMotion));

    let html = '';
    if (state.view === 'pages') {
      html = window.XPG.renderPagesView({
        themes: filteredThemes(),
        active: theme,
        mode: state.mode,
        backdrop: state.backdrop,
        getDraft
      });
    } else if (state.view === 'matrix' || state.view === 'app') {
      html = `<div class="specimen-stack">
        ${window.XPG.renderCanvas(theme, {
          mode: state.mode,
          view: state.view,
          tuning: draft.tuning,
          accent: draft.accent,
          backdrop: state.backdrop
        })}
      </div>`;
    } else if (state.view === 'split') {
      html = `<div class="split-grid">
        <div class="pane-wrap">
          <div class="pane-header"><span>${window.XPG.esc(theme.name)} — Light Mode</span><span class="studio-badge">LIGHT</span></div>
          ${window.XPG.renderCanvas(theme, { mode: 'light', view: 'matrix', tuning: draft.tuning, accent: draft.accent, backdrop: state.backdrop })}
        </div>
        <div class="pane-wrap">
          <div class="pane-header"><span>${window.XPG.esc(theme.name)} — Dark Mode</span><span class="studio-badge">DARK</span></div>
          ${window.XPG.renderCanvas(theme, { mode: 'dark', view: 'matrix', tuning: draft.tuning, accent: draft.accent, backdrop: state.backdrop })}
        </div>
      </div>`;
    } else if (state.view === 'compare') {
      const rightTheme = getCompareTheme();
      const rightDraft = getDraft(rightTheme.id);
      const opts = window.XPG.themes.map(t => `<option value="${t.id}">${window.XPG.esc(t.name)} (${t.sources.xp === 0 ? 'Aero+Glass' : 'Tri-Blend'})</option>`).join('');
      html = `<div class="split-grid">
        <div class="pane-wrap">
          <div class="pane-header">
            <select class="ui-select" id="cmp-left-theme" aria-label="Left theme">${opts}</select>
            <select class="ui-select" id="cmp-left-mode" aria-label="Left mode">
              <option value="light" ${state.compareLeftMode === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${state.compareLeftMode === 'dark' ? 'selected' : ''}>Dark</option>
            </select>
          </div>
          ${window.XPG.renderCanvas(theme, { mode: state.compareLeftMode, view: 'matrix', tuning: draft.tuning, accent: draft.accent, backdrop: state.backdrop })}
        </div>
        <div class="pane-wrap">
          <div class="pane-header">
            <select class="ui-select" id="cmp-right-theme" aria-label="Right theme">${opts}</select>
            <select class="ui-select" id="cmp-right-mode" aria-label="Right mode">
              <option value="light" ${state.compareRightMode === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${state.compareRightMode === 'dark' ? 'selected' : ''}>Dark</option>
            </select>
          </div>
          ${window.XPG.renderCanvas(rightTheme, { mode: state.compareRightMode, view: 'matrix', tuning: rightDraft.tuning, accent: rightDraft.accent, backdrop: state.backdrop })}
        </div>
      </div>`;
    } else if (state.view === 'audit') {
      html = window.XPG.renderAuditView(theme, { mode: state.mode, tuning: draft.tuning, accent: draft.accent });
    }

    const oldScroll = stage.scrollTop;
    // Preserve inner scroll panes (mail list, website, settings…) across re-renders
    const innerScroll = new Map();
    stage.querySelectorAll('[data-keep-scroll]').forEach(el => {
      const key = `${el.closest('.xpg-canvas')?.dataset.theme}:${el.closest('.xpg-canvas')?.dataset.appearance}:${el.dataset.keepScroll}`;
      innerScroll.set(key, el.scrollTop);
    });
    stage.innerHTML = html;
    stage.querySelectorAll('[data-keep-scroll]').forEach(el => {
      const key = `${el.closest('.xpg-canvas')?.dataset.theme}:${el.closest('.xpg-canvas')?.dataset.appearance}:${el.dataset.keepScroll}`;
      if (innerScroll.has(key)) el.scrollTop = innerScroll.get(key);
    });
    if (state.view === 'compare') {
      $('cmp-left-theme').value = theme.id;
      $('cmp-right-theme').value = getCompareTheme().id;
      $('cmp-left-theme').onchange = e => { state.activeThemeId = e.target.value; renderAll(); };
      $('cmp-right-theme').onchange = e => { state.compareThemeId = e.target.value; renderStage(); };
      $('cmp-left-mode').onchange = e => { state.compareLeftMode = e.target.value; renderStage(); };
      $('cmp-right-mode').onchange = e => { state.compareRightMode = e.target.value; renderStage(); };
    }
    window.XPG.hydrateCanvas(stage, renderStage);
    if (state.view === 'pages') {
      window.XPG.hydratePages(stage);
      window.XPG.fitPageThumbs(stage);
    }
    stage.scrollTop = oldScroll;
  }

  function renderInspector() {
    const theme = getActiveTheme();
    if (!theme) return;
    const draft = getDraft(theme.id);
    const activeAccent = draft.accent || theme.accent;

    document.querySelectorAll('[data-inspector-tab]').forEach(b => {
      b.setAttribute('aria-selected', String(b.dataset.inspectorTab === state.inspectorTab));
    });

    const container = $('inspector-body');
    if (state.inspectorTab === 'lab') {
      const groups = ['Lighting', 'Glass', 'Optics', 'Geometry'];
      const accentBlock = `<div class="lab-group">
        <div class="lab-group-title">Accent &amp; Swatches</div>
        <div class="swatch-grid">
          ${theme.swatches.map(hex => `<button type="button" class="accent-dot" data-accent-pick="${hex}" aria-label="Accent ${hex}" aria-pressed="${activeAccent.toLowerCase() === hex.toLowerCase()}" style="background:${hex}"></button>`).join('')}
          <input type="color" class="color-input" id="custom-accent" value="${activeAccent}" aria-label="Custom accent color">
        </div>
      </div>`;

      const slidersHtml = groups.map(group => {
        const ctrls = window.XPG.LAB_CONTROLS.filter(c => c.group === group);
        return `<div class="lab-group">
          <div class="lab-group-title">${group}</div>
          ${ctrls.map(c => {
            const val = draft.tuning[c.id] ?? theme.tuning[c.id];
            const isDirty = draft.tuning[c.id] !== undefined && draft.tuning[c.id] !== theme.tuning[c.id];
            return `<div class="lab-slider">
              <div class="lab-slider-head">
                <label for="lab-${c.id}">${c.label}</label>
                <span style="display:inline-flex;align-items:center;gap:4px">
                  ${isDirty ? `<button type="button" class="lab-reset-mini" data-reset-ctrl="${c.id}" title="Reset ${c.label}">↺</button>` : ''}
                  <output id="out-${c.id}">${val}${c.unit}</output>
                </span>
              </div>
              <input type="range" id="lab-${c.id}" data-lab-ctrl="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${val}">
            </div>`;
          }).join('')}
        </div>`;
      }).join('');

      container.innerHTML = accentBlock + slidersHtml;
    } else if (state.inspectorTab === 'notes') {
      const r = theme.rationale;
      container.innerHTML = `
        <div class="rationale-block"><strong>Design Thesis</strong><div>${window.XPG.esc(r.thesis || theme.description)}</div></div>
        <div class="rationale-block"><strong>Windows XP (${theme.sources.xp}%)</strong><div>${window.XPG.esc(r.fromXP || '—')}</div></div>
        <div class="rationale-block"><strong>Windows 7 Aero (${theme.sources.aero}%)</strong><div>${window.XPG.esc(r.fromAero || '—')}</div></div>
        <div class="rationale-block"><strong>Apple Liquid Glass (${theme.sources.glass}%)</strong><div>${window.XPG.esc(r.fromGlass || '—')}</div></div>
        <div class="rationale-block"><strong>Typography</strong><div>${window.XPG.esc(r.typography || '—')}</div></div>
        <div class="rationale-block"><strong>Capabilities</strong><div class="token-code">header: ${theme.capabilities.headerStyle} · icons: ${theme.capabilities.iconStyle} · glassBottomBar: ${theme.capabilities.glassBottomBar} · fieldsets: ${theme.capabilities.groupedFieldsets}</div></div>
      `;
    } else {
      const code = state.exportFormat === 'css'
        ? window.XPG.exportCSS(theme, draft.tuning, draft.accent)
        : window.XPG.exportDTCGJson(theme, draft.tuning, draft.accent);
      container.innerHTML = `
        <div class="lab-group">
          <div class="lab-group-title">Export Format</div>
          <div class="filter-row">
            <button type="button" class="chip-btn" data-export-fmt="css" aria-pressed="${state.exportFormat === 'css'}">CSS Variables</button>
            <button type="button" class="chip-btn" data-export-fmt="json" aria-pressed="${state.exportFormat === 'json'}">W3C Tokens JSON</button>
          </div>
          <textarea class="code-export" id="export-output" readonly>${window.XPG.esc(code)}</textarea>
          <div style="display:flex;gap:6px">
            <button type="button" class="ui-btn ui-btn-primary" id="btn-copy-export" style="flex:1;justify-content:center">Copy</button>
            <button type="button" class="ui-btn" id="btn-dl-export" style="flex:1;justify-content:center">Download</button>
          </div>
          <span id="export-status" style="font-size:11.5px;color:var(--ui-muted)"></span>
        </div>
        <div class="lab-group">
          <div class="lab-group-title">Saved Snapshots (${state.savedPresets.length})</div>
          <button type="button" class="ui-btn" id="btn-save-preset" style="justify-content:center">Save current tuning snapshot</button>
          <div style="display:grid;gap:5px">
            ${state.savedPresets.map((p, idx) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px">
              <button type="button" class="ui-btn" data-load-preset="${idx}" style="flex:1;justify-content:flex-start">${window.XPG.esc(p.label)}</button>
              <button type="button" class="lab-reset-mini" data-del-preset="${idx}" aria-label="Delete snapshot">✕</button>
            </div>`).join('') || '<span style="font-size:11.5px;color:var(--ui-muted)">No saved snapshots yet.</span>'}
          </div>
        </div>
      `;
    }
  }

  let rafPending = 0;
  function applyLiveTuningToCanvases() {
    if (rafPending) return;
    rafPending = requestAnimationFrame(() => {
      rafPending = 0;
      const theme = getActiveTheme();
      const draft = getDraft(theme.id);
      const style = window.XPG.buildInlineStyle(theme, draft.tuning, draft.accent);
      document.querySelectorAll(`.stage-scroll .xpg-canvas[data-theme="${theme.id}"]`).forEach(el => {
        el.setAttribute('style', style);
      });
    });
  }

  function renderAll() {
    if (!state.activeThemeId || !window.XPG.getTheme(state.activeThemeId)) {
      state.activeThemeId = window.XPG.themes[0]?.id || null;
    }
    $('studio-shell').classList.toggle('hide-left', state.hideLeft);
    $('studio-shell').classList.toggle('hide-right', state.hideRight);
    syncUrl();
    renderLibrary();
    renderStage();
    renderInspector();
  }

  function init() {
    // Populate backdrop select
    $('backdrop-select').innerHTML = window.XPG.BACKDROPS.map(b =>
      `<option value="${b.id}">${b.label}</option>`
    ).join('');

    // Wire top view tabs
    document.querySelector('.view-tabs').onclick = e => {
      const btn = e.target.closest('[data-view]');
      if (!btn) return;
      state.view = btn.dataset.view;
      renderAll();
    };

    // Header toggles
    $('toggle-left').onclick = () => { state.hideLeft = !state.hideLeft; renderAll(); };
    $('toggle-right').onclick = () => { state.hideRight = !state.hideRight; renderAll(); };
    $('mode-select').onchange = e => { state.mode = e.target.value; renderAll(); };
    $('backdrop-select').onchange = e => { state.backdrop = e.target.value; renderStage(); };
    $('sim-opaque').onclick = () => { state.simOpaque = !state.simOpaque; renderStage(); };
    $('sim-contrast').onclick = () => { state.simContrast = !state.simContrast; renderStage(); };
    $('sim-motion').onclick = () => { state.simReducedMotion = !state.simReducedMotion; renderStage(); };
    $('btn-reset-all').onclick = () => {
      const t = getActiveTheme();
      state.drafts[t.id] = { tuning: {}, accent: null };
      renderAll();
      announce(`Reset ${t.name} to authored defaults.`);
    };

    // Left library filters & theme picker
    document.querySelector('.rail-left').onclick = e => {
      const ff = e.target.closest('[data-family-filter]');
      if (ff) { state.familyFilter = ff.dataset.familyFilter; renderLibrary(); return; }
      const pick = e.target.closest('[data-pick-theme]');
      if (pick) {
        state.activeThemeId = pick.dataset.pickTheme;
        renderAll();
        announce(`Selected theme ${getActiveTheme().name}`);
      }
    };

    // Right inspector tabs & controls
    document.querySelector('.inspector-tabs').onclick = e => {
      const tab = e.target.closest('[data-inspector-tab]');
      if (!tab) return;
      state.inspectorTab = tab.dataset.inspectorTab;
      renderInspector();
    };

    $('inspector-body').addEventListener('input', e => {
      const theme = getActiveTheme();
      const draft = getDraft(theme.id);
      if (e.target.matches('[data-lab-ctrl]')) {
        const id = e.target.dataset.labCtrl;
        const ctrl = window.XPG.LAB_CONTROLS.find(c => c.id === id);
        const val = Number(e.target.value);
        draft.tuning[id] = val;
        const out = $(`out-${id}`);
        if (out) out.textContent = `${val}${ctrl.unit}`;
        if (state.view === 'audit') renderStage();
        else applyLiveTuningToCanvases();
      } else if (e.target.id === 'custom-accent') {
        draft.accent = e.target.value;
        if (state.view === 'audit') renderStage();
        else applyLiveTuningToCanvases();
      }
    });

    $('inspector-body').addEventListener('change', e => {
      if (e.target.matches('[data-lab-ctrl], #custom-accent')) renderInspector();
    });

    $('inspector-body').addEventListener('click', async e => {
      const theme = getActiveTheme();
      const draft = getDraft(theme.id);
      const swatch = e.target.closest('[data-accent-pick]');
      if (swatch) {
        draft.accent = swatch.dataset.accentPick;
        renderAll();
        return;
      }
      const rst = e.target.closest('[data-reset-ctrl]');
      if (rst) {
        delete draft.tuning[rst.dataset.resetCtrl];
        renderAll();
        return;
      }
      const fmt = e.target.closest('[data-export-fmt]');
      if (fmt) {
        state.exportFormat = fmt.dataset.exportFmt;
        renderInspector();
        return;
      }
      if (e.target.id === 'btn-copy-export') {
        const text = $('export-output')?.value || '';
        try {
          await navigator.clipboard.writeText(text);
          $('export-status').textContent = 'Copied to clipboard.';
        } catch {
          $('export-output')?.select();
          $('export-status').textContent = 'Selected output — press Ctrl/Cmd+C.';
        }
        return;
      }
      if (e.target.id === 'btn-dl-export') {
        const text = $('export-output')?.value || '';
        const ext = state.exportFormat === 'css' ? 'css' : 'tokens.json';
        window.XPG.downloadText(`${theme.id}.${ext}`, text);
        $('export-status').textContent = `Downloaded ${theme.id}.${ext}`;
        return;
      }
      if (e.target.id === 'btn-save-preset') {
        const label = `${theme.name} (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`;
        state.savedPresets.unshift({ label, themeId: theme.id, tuning: { ...draft.tuning }, accent: draft.accent });
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedPresets)); } catch {}
        renderInspector();
        return;
      }
      const load = e.target.closest('[data-load-preset]');
      if (load) {
        const p = state.savedPresets[Number(load.dataset.loadPreset)];
        if (p) {
          state.activeThemeId = p.themeId;
          state.drafts[p.themeId] = { tuning: { ...p.tuning }, accent: p.accent };
          renderAll();
        }
        return;
      }
      const del = e.target.closest('[data-del-preset]');
      if (del) {
        state.savedPresets.splice(Number(del.dataset.delPreset), 1);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedPresets)); } catch {}
        renderInspector();
      }
    });

    // Keyboard cycling with [ and ]
    document.addEventListener('keydown', e => {
      if (e.target.closest('input, select, textarea, [contenteditable]')) return;
      if (e.key === '[' || e.key === ']') {
        const list = filteredThemes();
        if (!list.length) return;
        const idx = list.findIndex(t => t.id === getActiveTheme().id);
        const next = list[(idx + (e.key === ']' ? 1 : -1) + list.length) % list.length];
        state.activeThemeId = next.id;
        renderAll();
        announce(`Switched to ${next.name}`);
      }
    });

    // Page Previews → studio state bridges
    const stageEl = $('stage-scroll');
    stageEl.addEventListener('xpg-pages-change', () => { syncUrl(); renderStage(); });
    stageEl.addEventListener('xpg-select-theme', e => {
      if (window.XPG.getTheme(e.detail.id)) state.activeThemeId = e.detail.id;
      if (e.detail.mode) state.mode = e.detail.mode;
      renderAll();
      stageEl.scrollTop = 0;
      announce(`Opened ${getActiveTheme().name}`);
    });
    stageEl.addEventListener('xpg-set-accent', e => {
      const t = window.XPG.getTheme(e.detail.themeId) || getActiveTheme();
      getDraft(t.id).accent = e.detail.hex;
      renderAll();
      announce(`Accent set to ${e.detail.hex}`);
    });
    stageEl.addEventListener('xpg-set-mode', e => {
      state.mode = e.detail.mode;
      renderAll();
    });
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => window.XPG.fitPageThumbs(stageEl)).observe(stageEl);
    }

    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

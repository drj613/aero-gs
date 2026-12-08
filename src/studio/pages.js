/* XPG Studio — Page Previews
   Realistic web-app pages rendered with each theme's tokens & primitives, shown in a browser viewport.

   ─── PAGE REGISTRATION CONTRACT ────────────────────────────────────────────────────────────────
   window.XPG.registerPage({
     id, label, icon, order, path?,           // path shown in the browser bar (default "/<id>")
     kind: 'app' | 'standalone',
     nav: { label, icon, group: 'Workspace' | 'Knowledge', count },   // 'app' pages: adds a sidenav route
     render(theme, ctx) → string | { main, bottombar, mainClass },     // 'app': content of .xpg-app-main
                                                                       // 'standalone': content of .pg-root
     actions: { name(arg, event, ctx) { … return false to skip re-render } }
   });
   ctx = { theme, mode, accent, uid, state, form, kit }
   Clickable elements: data-pg-act="<pageId>:<action>:<arg>"; inputs: data-pg-key="<key>" (→ ctx.form[key]).
   Navigation: data-pg-goto="<pageId>". Scroll containers: data-keep-scroll="<key>".
   window.XPG.pageKit = { icon, esc, avatar, appIcon, tabs, searchField, bottombar, group, setRow, swCtl,
                          selCtl, cbCtl, slider, fv, sparkline, appbar, emit }
   ─────────────────────────────────────────────────────────────────────────────────────────────── */
(function () {
  const X = window.XPG;
  const esc = X.esc;
  const S = X.shell;

  Object.assign(X.ICONS, {
    inbox: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v5.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V13z"/>',
    send: '<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4z"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
    reply: '<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6v1"/>',
    forward: '<path d="m15 7 5 5-5 5"/><path d="M20 12H10a6 6 0 0 0-6 6v1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
    chart: '<path d="M3 20h18"/><rect x="5" y="11" width="3" height="7" rx=".5"/><rect x="10.5" y="5" width="3" height="13" rx=".5"/><rect x="16" y="13" width="3" height="5" rx=".5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.2" r=".9" fill="currentColor"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m21 16-5-5-9 9"/>',
    heart: '<path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.9 4.3 6.2C19.5 15.4 12 20 12 20z"/>',
    heartFill: '<path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.9 4.3 6.2C19.5 15.4 12 20 12 20z" fill="currentColor"/>',
    starFill: '<path d="m12 3.5 2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.7 6.8 19.5l1-5.8-4.3-4.1 5.9-.8z" fill="currentColor"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>',
    upload: '<path d="M12 16V5m0 0-4 4m4-4 4 4M4 19h16"/>',
    cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1-.5 10z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8.5 20h7M12 16v4"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.2-1.6-1.2-2.8 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10" cy="7" r="1.2" fill="currentColor"/><circle cx="15" cy="7.5" r="1.2" fill="currentColor"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    volume: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    battery: '<rect x="2.5" y="7.5" width="17" height="9" rx="2"/><path d="M22 10.5v3"/><rect x="4.5" y="9.5" width="10" height="5" rx=".8" fill="currentColor" stroke="none"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    clip: '<path d="m20 11.5-8.2 8.2a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/>',
    filter: '<path d="M3.5 5h17l-6.5 8v5.5l-4 2V13z"/>',
    more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.8" r=".9" fill="currentColor"/>',
    zap: '<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/>',
    trendUp: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    trendDown: '<path d="m3 7 6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
    box: '<path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    power: '<path d="M12 3v8"/><path d="M6.5 6.5a8 8 0 1 0 11 0"/>',
    tag: '<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z"/><circle cx="8" cy="8.5" r="1.4"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
    map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>',
    pause: '<rect x="7" y="5.5" width="3.4" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.6" y="5.5" width="3.4" height="13" rx="1" fill="currentColor" stroke="none"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="6" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="m8.2 10.8 7-3.6M8.2 13.2l7 3.6"/>',
    plane: '<path d="M10.5 3.5c0-1 .7-1.5 1.5-1.5s1.5.5 1.5 1.5V9l7 4v2l-7-2v5l2 1.5V21L12 20l-3.5 1v-1.5l2-1.5v-5l-7 2v-2l7-4z"/>'
  });


  const icon = name => X.icon(name);
  const { avatar, appIcon, searchField } = S;

  // Thumbnails render pages at this design width, then scale down with CSS zoom.
  const DESIGN_WIDTH = 1200;
  const LAYOUTS = [
    { id: 'focus', label: 'This theme' },
    { id: 'split', label: 'Light × Dark' },
    { id: 'all', label: 'All themes' }
  ];

  /* ============================================================== REGISTRY */

  const REGISTRY = [];
  function registerPage(def) {
    if (!def || !def.id || typeof def.render !== 'function') return;
    const normalized = { kind: 'app', order: 500, icon: 'file', label: def.id, actions: {}, ...def };
    const i = REGISTRY.findIndex(p => p.id === def.id);
    if (i >= 0) REGISTRY[i] = normalized;
    else REGISTRY.push(normalized);
    REGISTRY.sort((a, b) => a.order - b.order);
  }
  const getPage = id => REGISTRY.find(p => p.id === id);

  const params = new URLSearchParams(location.search);
  const pageState = {
    page: params.get('page') || 'dashboard',
    layout: LAYOUTS.some(l => l.id === params.get('layout')) ? params.get('layout') : 'focus',
    form: {}
  };

  /* ================================================================== KIT */

  let activeRoot = null;
  const emit = (name, detail) => activeRoot && activeRoot.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
  const fv = (key, fallback) => (key in pageState.form ? pageState.form[key] : fallback);

  function tabs(labels, active, actPrefix, style = '') {
    return `<div class="xpg-tabs" role="tablist" style="--tab-index:${active};--tab-count:${labels.length};${style}">
      ${labels.map((l, i) => `<button type="button" class="xpg-tab" role="tab" data-pg-act="${actPrefix}:${i}" aria-selected="${i === active}">${esc(l)}</button>`).join('')}
      <span class="xpg-tab-lens" aria-hidden="true"></span>
    </div>`;
  }

  const group = (theme, title, inner) => theme.capabilities.groupedFieldsets
    ? `<fieldset class="xpg-fieldset pg-set-group"><legend>${title}</legend>${inner}</fieldset>`
    : `<section class="xpg-card pg-set-group"><h4>${title}</h4>${inner}</section>`;
  const setRow = (label, desc, control, lead = '') =>
    `<div class="pg-set-row">${lead}<div class="pg-set-label">${label}${desc ? `<span>${desc}</span>` : ''}</div><div class="pg-set-control">${control}</div></div>`;
  const swCtl = (key, label, def = false) => `<input type="checkbox" role="switch" class="xpg-switch" data-pg-key="${key}" ${fv(key, def) ? 'checked' : ''} aria-label="${esc(label)}">`;
  const selCtl = (key, opts, label, def = opts[0]) => `<select class="xpg-select" data-pg-key="${key}" aria-label="${esc(label)}">${opts.map(o => `<option ${o === fv(key, def) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  const cbCtl = (key, label, def = false) => `<label class="xpg-check-label"><input type="checkbox" class="xpg-checkbox" data-pg-key="${key}" ${fv(key, def) ? 'checked' : ''}> ${label}</label>`;
  function slider(key, min, max, def, suffix = '%', label = '') {
    const v = Number(fv(key, def));
    return `<span class="xpg-slider-wrap pg-slider" style="--frac:${((v - min) / (max - min)).toFixed(3)}">
        <span class="xpg-slider-track"><span class="xpg-slider-thumb"></span></span>
        <input type="range" min="${min}" max="${max}" value="${v}" data-pg-key="${key}" data-pg-range="${min},${max}" data-pg-suffix="${suffix}" aria-label="${esc(label || key)}">
      </span><output class="pg-slider-out">${v}${suffix}</output>`;
  }

  // Chart geometry
  function points(values, w, h, min, max, padTop = 6) {
    const step = w / (values.length - 1);
    return values.map((v, i) => [+(i * step).toFixed(2), +(padTop + (1 - (v - min) / (max - min)) * (h - padTop)).toFixed(2)]);
  }
  function smoothPath(pts) {
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(2)},${c1[1].toFixed(2)} ${c2[0].toFixed(2)},${c2[1].toFixed(2)} ${p2[0]},${p2[1]}`;
    }
    return d;
  }
  const areaPath = (pts, h) => `${smoothPath(pts)} L${pts[pts.length - 1][0]},${h} L0,${h} Z`;
  function sparkline(values, tone = 'var(--pg-c1)') {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const pts = points(values, 100, 32, min - (max - min) * 0.15, max, 3);
    return `<svg class="pg-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true" style="--tone:${tone}">
      <path class="pg-spark-area" d="${areaPath(pts, 32)}"/><path class="pg-spark-line" d="${smoothPath(pts)}"/>
    </svg>`;
  }

  const appbar = (theme, ctx, opts = {}) => S.appbar(theme, opts);
  const bottombar = (theme, parts) => S.bottombar(theme, parts);

  const kit = { icon, esc, avatar, appIcon, tabs, searchField, bottombar, group, setRow, swCtl, selCtl, cbCtl, slider, fv, sparkline, appbar, emit, points, smoothPath, areaPath };

  /* ============================================================ APP SHELL */

  const NAV_GROUPS = ['Workspace', 'Knowledge'];

  function renderAppPage(theme, ctx, page) {
    const out = page.render(theme, ctx);
    const content = typeof out === 'string' ? { main: out } : (out || {});
    const routes = REGISTRY.filter(p => p.kind === 'app' && p.nav);
    const groups = NAV_GROUPS.map(g => ({
      head: g,
      items: routes.filter(p => (p.nav.group || 'Workspace') === g).map(p => ({
        label: p.nav.label || p.label,
        icon: p.nav.icon || p.icon,
        count: p.nav.count,
        current: p.id === page.id,
        attrs: `data-pg-goto="${p.id}"`
      }))
    })).filter(g => g.items.length);
    const foot = `<div class="pg-upgrade">
        <strong>Team plan</strong>
        <span class="pg-small">7 of 10 seats · 412 GB of 1 TB</span>
        <div class="xpg-progress" role="progressbar" aria-label="Storage used" aria-valuenow="41" aria-valuemin="0" aria-valuemax="100"><div class="xpg-progress-fill" style="--progress:41%"></div></div>
        <button type="button" class="xpg-btn xpg-btn-primary pg-btn-block" data-pg-goto="checkout">${icon('zap')} Upgrade to Studio</button>
      </div>`;
    return S.app(theme, {
      appbar: S.appbar(theme, { meta: `<span class="pg-workspace">Quinn Studio ${icon('chevronDown')}</span>` }),
      sidenav: S.sidenav([{ head: '', items: [{ label: 'New project', icon: 'plus', attrs: 'data-pg-goto="projects"' }] }, ...groups], foot),
      main: content.main || '',
      mainClass: content.mainClass || '',
      bottombar: content.bottombar || ''
    });
  }

  function renderPageCanvas(theme, { page: pageId, mode = 'light', tuning = {}, accent = null, backdrop = 'theme' }) {
    const page = getPage(pageId) || REGISTRY[0];
    const style = X.buildInlineStyle(theme, tuning, accent);
    const activeAccent = accent || theme.accent;
    const bdAttr = backdrop && backdrop !== 'theme' ? ` data-backdrop="${esc(backdrop)}"` : '';
    const ctx = { theme, mode, accent: activeAccent, uid: `${theme.id}-${mode}`, state: pageState, form: pageState.form, kit };
    let inner = '';
    try {
      inner = page.kind === 'app' ? renderAppPage(theme, ctx, page) : page.render(theme, ctx);
    } catch (err) {
      console.error(`Page "${page.id}" failed to render`, err);
      inner = `<div class="pg-error">Page “${esc(page.label)}” failed to render: ${esc(err.message)}</div>`;
    }
    return `<div class="xpg-canvas pg-canvas" data-page="${esc(page.id)}" data-theme="${esc(theme.id)}" data-appearance="${mode}" data-icon-style="${theme.capabilities.iconStyle}"${bdAttr} style="${style}">
      <div class="pg-root" style="${S.paletteStyle(theme, accent)}">${inner}</div>
    </div>`;
  }

  /* ============================================================ DASHBOARD */

  const KPIS = [
    { label: 'Revenue', value: '$84,210', delta: '+12.4%', up: true, tone: 'var(--pg-c1)', data: [30, 34, 31, 38, 42, 40, 47, 45, 52, 58, 55, 63] },
    { label: 'Active projects', value: '42', delta: '+6', up: true, tone: 'var(--pg-c2)', data: [50, 52, 51, 55, 54, 58, 60, 59, 62, 61, 65, 67] },
    { label: 'Approval rate', value: '91%', delta: '+4 pt', up: true, tone: 'var(--pg-c3)', data: [3.1, 3.2, 3.0, 3.3, 3.4, 3.3, 3.5, 3.6, 3.5, 3.7, 3.8, 3.84] },
    { label: 'Avg. turnaround', value: '2.4d', delta: '−0.6d', up: false, tone: 'var(--pg-c4)', data: [18, 16, 17, 15, 16, 14, 15, 13, 14, 12, 13, 12] }
  ];
  const REVENUE = [42, 48, 45, 53, 58, 55, 63, 68, 64, 72, 78, 84];
  const REVENUE_LY = [36, 38, 41, 40, 44, 47, 46, 50, 53, 52, 57, 60];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const SOURCES = [
    { label: 'Referrals', pct: 42, tone: 'var(--pg-c1)' },
    { label: 'Website', pct: 24, tone: 'var(--pg-c2)' },
    { label: 'Instagram', pct: 18, tone: 'var(--pg-c3)' },
    { label: 'Events', pct: 16, tone: 'var(--pg-c4)' }
  ];
  const ORDERS = [
    { id: 'INV-2291', name: 'Mara Quinn', tone: 1, product: 'Bloom campaign · phase 2', amount: '$1,240.00', status: 'Paid', badge: 'ready' },
    { id: 'INV-2290', name: 'Jun Park', tone: 2, product: 'Lookbook retouching', amount: '$108.00', status: 'Paid', badge: 'ready' },
    { id: 'INV-2289', name: 'Lena Ortiz', tone: 3, product: 'Brand refresh', amount: '$39.00', status: 'Pending', badge: 'review' },
    { id: 'INV-2288', name: 'Theo Grant', tone: 4, product: 'Packaging photography', amount: '$249.00', status: 'Overdue', badge: 'draft' },
    { id: 'INV-2287', name: 'Priya Shah', tone: 0, product: 'Social content, Nov', amount: '$420.00', status: 'Paid', badge: 'ready' }
  ];
  const ACTIVITY = [
    { name: 'Jun Park', tone: 2, text: 'moved <strong>Lookbook retouching</strong> to Review', time: '4m' },
    { name: 'Lena Ortiz', tone: 3, text: 'left 4 comments on <strong>Bloom hero v3</strong>', time: '38m' },
    { name: 'Mara Quinn', tone: 1, text: 'approved <strong>12 selects</strong> for Halcyon', time: '2h' },
    { name: 'Priya Shah', tone: 0, text: 'invited <strong>2 clients</strong> to the Bloom portal', time: '5h' }
  ];


  registerPage({
    id: 'dashboard', label: 'Dashboard', icon: 'chart', order: 10, path: '/overview', kind: 'app',
    nav: { label: 'Overview', icon: 'home', group: 'Workspace' },
    actions: { tab(i, e, ctx) { ctx.state.dashTab = Number(i); } },
    render(theme, ctx) {
      const W = 600;
      const H = 200;
      const ptsA = points(REVENUE, W, H, 30, 90, 0);
      const ptsB = points(REVENUE_LY, W, H, 30, 90, 0);
      const gid = `pg-rev-${ctx.uid}`;
      const last = ptsA[ptsA.length - 1];
      let acc = 0;
      const donut = SOURCES.map(s => {
        const seg = `<circle r="15.915" cx="21" cy="21" style="stroke:${s.tone}" stroke-dasharray="${s.pct - 0.8} ${100 - s.pct + 0.8}" stroke-dashoffset="${-acc}"/>`;
        acc += s.pct;
        return seg;
      }).join('');
      return { main: `<div class="pg-scroll pg-dash" data-keep-scroll="dash">
        <div class="pg-page-head">
          <div><h2>Good afternoon, Avery</h2><p class="pg-muted">Here’s what happened across Quinn Studio this month.</p></div>
          <div class="pg-head-actions">
            <select class="xpg-select" aria-label="Date range"><option>Last 30 days</option><option>Quarter to date</option><option>Year to date</option></select>
            <button type="button" class="xpg-btn">${icon('download')} Export</button>
            <button type="button" class="xpg-btn xpg-btn-primary">${icon('plus')} New report</button>
          </div>
        </div>
        ${tabs(['Overview', 'Revenue', 'Clients', 'Team'], ctx.state.dashTab || 0, 'dashboard:tab', 'width:380px')}
        <div class="pg-kpis">
          ${KPIS.map(k => `<div class="xpg-card xpg-metric-card pg-kpi">
            <div class="pg-kpi-top"><span>${k.label}</span><span class="pg-delta">${icon(k.up ? 'trendUp' : 'trendDown')}${k.delta}</span></div>
            <span class="xpg-metric-value">${k.value}</span>
            ${sparkline(k.data, k.tone)}
          </div>`).join('')}
        </div>
        <div class="pg-dash-grid">
          <section class="xpg-card pg-chart-card">
            <div class="pg-card-head">
              <div><h4>Revenue</h4><span class="pg-muted pg-small">Monthly recurring + project fees, USD</span></div>
              <div class="pg-legend"><span><i style="--c:var(--pg-c1)"></i>2026</span><span><i style="--c:var(--pg-c2)"></i>2025</span></div>
            </div>
            <div class="pg-chart">
              <div class="pg-chart-y"><span>$90k</span><span>$75k</span><span>$60k</span><span>$45k</span><span>$30k</span></div>
              <div class="pg-chart-plot">
                <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-label="Revenue by month chart" role="img">
                  <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style="stop-color:var(--pg-c1);stop-opacity:.34"/><stop offset="1" style="stop-color:var(--pg-c1);stop-opacity:0"/>
                  </linearGradient></defs>
                  <g class="pg-chart-grid">${[0, 0.25, 0.5, 0.75, 1].map(f => `<line x1="0" x2="${W}" y1="${f * H}" y2="${f * H}"/>`).join('')}</g>
                  <path d="${areaPath(ptsA, H)}" fill="url(#${gid})"/>
                  <path class="pg-chart-line is-b" d="${smoothPath(ptsB)}"/>
                  <path class="pg-chart-line" d="${smoothPath(ptsA)}"/>
                </svg>
                <span class="pg-chart-marker" style="left:${(last[0] / W) * 100}%;top:${(last[1] / H) * 100}%"></span>
                <span class="pg-chart-tip" style="left:${(last[0] / W) * 100}%;top:${(last[1] / H) * 100}%"><span class="pg-muted">Dec 2026</span><strong>$84.2k</strong></span>
              </div>
              <div class="pg-chart-x">${MONTHS.map(m => `<span>${m}</span>`).join('')}</div>
            </div>
          </section>
          <section class="xpg-card">
            <div class="pg-card-head"><h4>Lead sources</h4><button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon" aria-label="More">${icon('more')}</button></div>
            <div class="pg-donut-wrap">
              <div class="pg-donut"><svg viewBox="0 0 42 42" aria-hidden="true"><circle class="pg-donut-track" r="15.915" cx="21" cy="21"/>${donut}</svg>
                <div class="pg-donut-label"><strong>1,284</strong><span>leads</span></div></div>
              <div class="pg-src-list">
                ${SOURCES.map(s => `<div><div class="pg-src-row"><span>${s.label}</span><b>${s.pct}%</b></div><span class="pg-bar"><i style="--w:${s.pct * 2}%;--c:${s.tone}"></i></span></div>`).join('')}
              </div>
            </div>
          </section>
        </div>
        <div class="pg-dash-grid">
          <section class="xpg-card">
            <div class="pg-card-head"><h4>Recent invoices</h4><button type="button" class="xpg-btn xpg-btn-ghost" data-pg-goto="clients">View all ${icon('next')}</button></div>
            <div class="xpg-table-wrap"><table class="xpg-table">
              <thead><tr><th>Invoice</th><th>Client</th><th>Project</th><th style="text-align:right">Amount</th><th>Status</th></tr></thead>
              <tbody>${ORDERS.map((o, i) => `<tr class="${i === 0 ? 'is-selected' : ''}">
                <td class="pg-mono">${o.id}</td>
                <td><span class="pg-cell-user">${avatar(o.name, o.tone, 'is-sm')}${o.name}</span></td>
                <td>${o.product}</td>
                <td class="pg-mono" style="text-align:right">${o.amount}</td>
                <td><span class="xpg-badge" data-tone="${o.badge}">${o.status}</span></td>
              </tr>`).join('')}</tbody>
            </table></div>
          </section>
          <section class="xpg-card">
            <div class="pg-card-head"><h4>Team activity</h4><span class="xpg-badge" data-tone="ready">Live</span></div>
            <div class="pg-feed">
              ${ACTIVITY.map(a => `<div class="pg-feed-item">${avatar(a.name, a.tone, 'is-sm')}<span><strong>${a.name}</strong> ${a.text}</span><time class="pg-muted">${a.time}</time></div>`).join('')}
            </div>
            <button type="button" class="xpg-btn" style="margin-top:auto">${icon('users')} Invite teammates</button>
          </section>
        </div>
      </div>` };
    }
  });

  /* ================================================================= MAIL */

  const MESSAGES = [
    {
      id: 'm1', from: 'Mara Quinn', email: 'mara@quinnstudio.co', tone: 1, subject: 'Final selects for the Bloom campaign',
      preview: 'Hi Avery — I’ve narrowed the aerial set down to 24 frames. The golden-hour rows are the standouts…',
      time: '9:42 AM', label: ['Clients', 'var(--pg-c2)'], attach: true, starred: true,
      body: [
        'Hi Avery,',
        'I’ve narrowed the aerial flower-field set down to 24 frames. The golden-hour rows are the standouts — the diagonal planting gives us a natural leading line for the headline lockup, and the warm/cool alternation reads well even at thumbnail size.',
        'I also pulled two of the contour studies for the packaging insert. They’re a nice quiet counterpoint to the saturated hero images. Let me know if you want me to retouch the path in the upper-left corner before handoff.',
        'Talk soon,<br>Mara'
      ],
      files: [['meadow', 'bloom-hero-01.jpg', '18.4 MB'], ['meridian', 'contour-insert.jpg', '9.2 MB'], [null, 'Selects-v2.pdf', '2.1 MB']]
    },
    {
      id: 'm2', from: 'Jun Park', email: 'jun@northwind.co', tone: 2, subject: 'Lookbook retouching is in review',
      preview: 'All 48 frames are retouched and uploaded to the library. Skin tones on 12–19 could use a second look…',
      time: '8:15 AM', label: ['Team', 'var(--pg-c3)'],
      body: ['All 48 lookbook frames are retouched and uploaded to the library. I moved the card to Review on the board.', 'Skin tones on frames 12–19 could use a second look under the warmer grade. Notes are pinned on each image.', '— Jun']
    },
    {
      id: 'm3', from: 'Northwind Billing', email: 'billing@northwind.co', tone: 0, subject: 'Your invoice for November',
      preview: 'Invoice INV-2291 for $1,240.00 is now available. Payment will be collected on December 12…',
      time: 'Yesterday', label: ['Finance', 'var(--pg-c4)'],
      body: ['Invoice INV-2291 for $1,240.00 is now available in your account.', 'Payment will be collected automatically on December 12 from the card ending in 4417.']
    },
    {
      id: 'm4', from: 'Lena Ortiz', email: 'lena@halcyon.design', tone: 3, subject: 'Re: Glass study palette',
      preview: 'Love the frosted variant. Could we try a cooler rim light on the hero card and push the blur a bit…',
      time: 'Yesterday', label: ['Clients', 'var(--pg-c2)'], starred: true,
      body: ['Love the frosted variant! Could we try a cooler rim light on the hero card and push the blur a little further? It’s reading slightly flat over the darker wallpapers.', 'Otherwise this is very close. Great work.', 'Lena']
    },
    {
      id: 'm5', from: 'Theo Grant', email: 'theo@northwind.co', tone: 4, subject: 'Lunch Thursday?',
      preview: 'There’s a new ramen place two blocks from the studio. Want to check it out after the review?',
      time: 'Mon',
      body: ['There’s a new ramen place two blocks from the studio. Want to check it out after the design review on Thursday?', '— T']
    },
    {
      id: 'm6', from: 'Northwind', email: 'digest@northwind.co', tone: 1, subject: 'Your weekly studio summary',
      preview: '6 projects moved forward this week, 3 approvals came in and 2 invoices were paid…',
      time: 'Mon', label: ['Updates', 'var(--pg-c5)'],
      body: ['6 projects moved forward this week, 3 client approvals came in and 2 invoices were paid.', 'Your library is using 412 GB of your 1 TB plan.']
    },
    {
      id: 'm7', from: 'Priya Shah', email: 'priya@shahlegal.com', tone: 0, subject: 'Contract draft v3',
      preview: 'Attached is the revised draft with the usage terms we discussed on Friday. The main change is…',
      time: 'Dec 1', attach: true,
      body: ['Attached is the revised draft with the usage terms we discussed on Friday.', 'The main change is in section 4 — usage is now perpetual for print but limited to 24 months for paid social.', 'Best,<br>Priya'],
      files: [[null, 'Contract_v3.pdf', '384 KB']]
    }
  ];


  registerPage({
    id: 'mail', label: 'Inbox', icon: 'mail', order: 40, path: '/inbox', kind: 'app',
    nav: { label: 'Inbox', icon: 'inbox', group: 'Workspace', count: 3 },
    actions: {
      open(id, e, ctx) { ctx.state.mailId = id; (ctx.state.mailRead ||= new Set(['m3', 'm5', 'm6', 'm7'])).add(id); },
      folder(i, e, ctx) { ctx.state.mailFolder = Number(i); }
    },
    render(theme, ctx) {
      const st = ctx.state;
      const read = (st.mailRead ||= new Set(['m3', 'm5', 'm6', 'm7']));
      const msg = MESSAGES.find(m => m.id === st.mailId) || MESSAGES[0];
      const unread = MESSAGES.filter(m => !read.has(m.id)).length;
      const main = `
        <div class="xpg-toolbar pg-bar-flush">
          <button type="button" class="xpg-btn xpg-btn-primary">${icon('edit')} Compose</button>
          <span class="pg-vsep"></span>
          <button type="button" class="xpg-btn">${icon('reply')} Reply</button>
          <button type="button" class="xpg-btn">${icon('forward')} Forward</button>
          <button type="button" class="xpg-btn xpg-btn-ghost">${icon('archive')} Archive</button>
          <button type="button" class="xpg-btn xpg-btn-ghost">${icon('trash')} Delete</button>
          <span class="pg-spacer"></span>
          ${searchField('Search messages')}
        </div>
        <div class="pg-mail">
          <div class="pg-mail-list">
            <div class="pg-list-head">${tabs(['Inbox', 'Starred', 'Sent', 'Drafts'], st.mailFolder || 0, 'mail:folder')}</div>
            <div class="pg-mail-items" data-keep-scroll="mail-list">
              ${MESSAGES.map(m => {
                const isUnread = !read.has(m.id);
                return `<button type="button" class="pg-mail-item ${m.id === msg.id ? 'is-selected' : ''} ${isUnread ? 'is-unread' : ''}" data-pg-act="mail:open:${m.id}">
                  ${avatar(m.from, m.tone)}
                  <span class="pg-mail-main">
                    <span class="pg-mail-row"><span class="pg-mail-from">${esc(m.from)}</span><time class="pg-mail-time">${m.time}</time></span>
                    <span class="pg-mail-subj">${esc(m.subject)}</span>
                    <span class="pg-mail-prev pg-muted">${esc(m.preview)}</span>
                    <span class="pg-mail-flags">
                      ${isUnread ? '<span class="pg-chip is-strong">New</span>' : ''}
                      ${m.label ? `<span class="pg-chip">${m.label[0]}</span>` : ''}
                      ${m.attach ? icon('clip') : ''}${m.starred ? `<span class="pg-star-on">${icon('starFill')}</span>` : ''}
                    </span>
                  </span>
                </button>`;
              }).join('')}
            </div>
          </div>
          <article class="pg-reader">
            <header class="pg-reader-head">
              <div class="pg-reader-title">
                <h2>${esc(msg.subject)}</h2>
                <div class="pg-inline-actions">
                  <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon" aria-label="Star">${icon(msg.starred ? 'starFill' : 'star')}</button>
                  <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon" aria-label="More actions">${icon('more')}</button>
                </div>
              </div>
              <div class="pg-reader-from">
                ${avatar(msg.from, msg.tone, 'is-md')}
                <div><strong>${esc(msg.from)}</strong> <span class="pg-muted">&lt;${esc(msg.email)}&gt;</span><div class="pg-muted pg-small">To: Avery Chen · ${msg.time}</div></div>
                ${msg.label ? `<span class="pg-chip" style="margin-left:auto">${msg.label[0]}</span>` : ''}
              </div>
            </header>
            <div class="pg-reader-body" data-keep-scroll="mail-reader">
              ${msg.body.map(p => `<p>${p}</p>`).join('')}
              ${msg.files ? `<div class="pg-attachments">${msg.files.map(([art, name, size]) => `<button type="button" class="pg-attach">
                  ${art ? `<img src="assets/${art}.jpg" alt="">` : `<span class="pg-attach-file">${icon('file')}</span>`}
                  <span><strong>${name}</strong><small class="pg-muted">${size}</small></span></button>`).join('')}</div>` : ''}
            </div>
            <div class="pg-reply">
              <textarea class="pg-textarea" rows="2" placeholder="Reply to ${esc(msg.from.split(' ')[0])}…" aria-label="Reply"></textarea>
              <div class="pg-reply-actions">
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon" aria-label="Attach file">${icon('clip')}</button>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon" aria-label="Insert image">${icon('image')}</button>
                <span class="pg-spacer"></span>
                <button type="button" class="xpg-btn xpg-btn-primary">${icon('send')} Send</button>
              </div>
            </div>
          </article>
        </div>`;
      return { main, bottombar: bottombar(theme, { left: `${MESSAGES.length} conversations · ${unread} unread`, right: `${icon('refresh')} Synced just now` }) };
    }
  });

  /* =============================================================== PHOTOS */

  const PHOTOS = [
    { id: 'p1', art: 'meadow', pos: '40% 55%', name: 'Flower rows, golden hour', file: 'IMG_2041.jpg', size: 'big', fav: true },
    { id: 'p2', art: 'facet', pos: '30% 50%', name: 'Blue facets', file: 'IMG_2044.jpg' },
    { id: 'p3', art: 'meridian', pos: '50% 50%', name: 'Contour study I', file: 'IMG_2047.jpg', fav: true },
    { id: 'p4', art: 'nocturne', pos: '62% 40%', name: 'Silk ribbons', file: 'IMG_2052.jpg', size: 'tall' },
    { id: 'p5', art: 'facet', pos: '45% 80%', name: 'Crystal edge', file: 'IMG_2058.jpg' },
    { id: 'p6', art: 'meadow', pos: '90% 85%', name: 'Marigold edge', file: 'IMG_2061.jpg', filter: 'saturate(1.25) hue-rotate(-10deg)' },
    { id: 'p7', art: 'facet', pos: '85% 30%', name: 'Prism light', file: 'IMG_2063.jpg', size: 'wide' },
    { id: 'p8', art: 'meridian', pos: '15% 75%', name: 'Contour study II', file: 'IMG_2070.jpg', filter: 'contrast(1.08) saturate(.8)' },
    { id: 'p9', art: 'nocturne', pos: '15% 70%', name: 'Night fold', file: 'IMG_2074.jpg' },
    { id: 'p10', art: 'meridian', pos: '85% 40%', name: 'Contour study III', file: 'IMG_2079.jpg', fav: true },
    { id: 'p11', art: 'meadow', pos: '5% 15%', name: 'Field path', file: 'IMG_2083.jpg', filter: 'sepia(.2) saturate(1.1)' }
  ];

  function histogram(seed) {
    const ys = [];
    for (let i = 0; i <= 40; i++) {
      const x = i / 40;
      const v = 0.55 * Math.exp(-((x - 0.28 - seed * 0.03) ** 2) / 0.012) +
        0.85 * Math.exp(-((x - 0.62 + seed * 0.02) ** 2) / 0.02) +
        0.3 * Math.exp(-((x - 0.9) ** 2) / 0.004) + 0.06 * Math.sin(i * 1.7 + seed);
      ys.push(Math.max(0.02, v));
    }
    const pts = points(ys, 100, 40, 0, 1, 2);
    const shifted = points(ys.map((v, i) => ys[Math.min(40, i + 2)] * 0.9), 100, 40, 0, 1, 2);
    return `<svg class="pg-histo" viewBox="0 0 100 40" preserveAspectRatio="none" aria-label="Histogram" role="img">
      <path d="${areaPath(shifted, 40)}" style="fill:color-mix(in srgb, var(--pg-c2) 40%, transparent)"/>
      <path d="${areaPath(pts, 40)}" style="fill:color-mix(in srgb, var(--pg-c1) 55%, transparent)"/>
    </svg>`;
  }


  registerPage({
    id: 'photos', label: 'Library', icon: 'image', order: 60, path: '/library/bloom-campaign', kind: 'app',
    nav: { label: 'Asset library', icon: 'image', group: 'Workspace' },
    actions: {
      pick(id, e, ctx) { ctx.state.photoId = id; },
      view(i, e, ctx) { ctx.state.photoView = Number(i); },
      album(a, e, ctx) { ctx.state.album = a; }
    },
    render(theme, ctx) {
      const st = ctx.state;
      const sel = PHOTOS.find(p => p.id === st.photoId) || PHOTOS[0];
      const selIdx = PHOTOS.indexOf(sel);
      const album = st.album || 'Bloom campaign';
      const albums = [['Bloom campaign', 'meadow', 24], ['Contours', 'meridian', 12], ['Night studies', 'nocturne', 31], ['Glass & light', 'facet', 18]];
      const main = `
        <div class="xpg-toolbar is-glass pg-photo-toolbar">
          <nav class="xpg-breadcrumbs" aria-label="Path" style="flex:1">
            <button type="button">Library</button><span aria-hidden="true">/</span>
            <button type="button">Albums</button><span aria-hidden="true">/</span>
            <strong>${esc(album)}</strong>
          </nav>
          ${tabs(['Grid', 'Moments', 'Map'], st.photoView || 0, 'photos:view', 'width:220px')}
          <button type="button" class="xpg-btn">${icon('share')} Share</button>
          <button type="button" class="xpg-btn xpg-btn-primary">${icon('upload')} Upload</button>
        </div>
        <div class="pg-photos">
          <div class="pg-photos-main" data-keep-scroll="photos-main">
            <div class="pg-page-head">
              <div><h2>${esc(album)}</h2><p class="pg-muted">June 14 – 18, 2026 · Salinas Valley shoot · 24 assets</p></div>
              <div class="pg-head-actions">
                <button type="button" class="xpg-btn">${icon('edit')} Edit</button>
                <button type="button" class="xpg-btn xpg-btn-default">${icon('play')} Present</button>
              </div>
            </div>
            <div class="pg-albums">${albums.map(([a, art, n]) => `<button type="button" class="pg-album ${album === a ? 'is-current' : ''}" data-pg-act="photos:album:${a}"><img src="assets/${art}.jpg" alt=""><span><strong>${a}</strong><small>${n} assets</small></span></button>`).join('')}</div>
            <div class="pg-photo-grid">
              ${PHOTOS.map(p => `<button type="button" class="pg-tile ${p.size ? `is-${p.size}` : ''} ${p.id === sel.id ? 'is-selected' : ''}" data-pg-act="photos:pick:${p.id}" aria-label="${esc(p.name)}">
                <img src="assets/${p.art}.jpg" alt="" style="object-position:${p.pos};${p.filter ? `filter:${p.filter}` : ''}">
                ${p.id === sel.id ? `<span class="pg-tile-check">${icon('check')}</span>` : ''}
                ${p.fav ? `<span class="pg-tile-fav">${icon('heartFill')}</span>` : ''}
              </button>`).join('')}
            </div>
          </div>
          <aside class="pg-photos-info" data-keep-scroll="photos-info">
            <div class="xpg-optic-photo">
              <img src="assets/${sel.art}.jpg" alt="${esc(sel.name)}" style="object-position:${sel.pos};${sel.filter ? `filter:${sel.filter}` : ''}">
              <span class="xpg-photo-lens">
                <span class="xpg-photo-filter" aria-hidden="true"><span class="xpg-photo-sample"><img src="assets/${sel.art}.jpg" alt="" style="object-position:${sel.pos}"></span></span>
                <button type="button" class="xpg-photo-action">Open ${icon('next')}</button>
              </span>
            </div>
            <div class="pg-info-title">
              <strong>${esc(sel.name)}</strong>
              <span class="pg-muted pg-small">${sel.file} · Jun ${14 + (selIdx % 5)}, 2026</span>
              <span class="pg-stars" aria-label="${5 - (selIdx % 2)} stars">${[0, 1, 2, 3, 4].map(i => `<span class="${i < 5 - (selIdx % 2) ? '' : 'is-off'}">${icon('starFill')}</span>`).join('')}</span>
            </div>
            <dl class="pg-meta">
              <dt>${icon('camera')} Camera</dt><dd>Fujifilm X-T5</dd>
              <dt>Lens</dt><dd>XF 23mm f/1.4</dd>
              <dt>Exposure</dt><dd>1/${250 + selIdx * 40}s · f/2.8</dd>
              <dt>Size</dt><dd>6240 × 4160 · ${(18.4 - selIdx * 0.7).toFixed(1)} MB</dd>
              <dt>${icon('user')} Owner</dt><dd>Mara Quinn</dd>
            </dl>
            <div class="pg-info-block"><span class="pg-small pg-muted">Histogram</span>${histogram(selIdx)}</div>
            <div class="pg-tags">${['aerial', 'campaign', 'warm', 'selects'].map(t => `<span class="xpg-badge">${icon('tag')}${t}</span>`).join('')}</div>
            <button type="button" class="xpg-btn xpg-btn-primary pg-btn-block">${icon('checkCircle')} Approve for client</button>
          </aside>
        </div>`;
      return {
        main,
        bottombar: bottombar(theme, {
          left: `${selIdx + 1} of ${PHOTOS.length} selected`,
          center: theme.capabilities.glassBottomBar ? `<span class="pg-transport">
              <button type="button" class="xpg-btn xpg-btn-orb" aria-label="Previous">${icon('prev')}</button>
              <button type="button" class="xpg-btn xpg-btn-orb xpg-btn-primary" aria-label="Present">${icon('play')}</button>
              <button type="button" class="xpg-btn xpg-btn-orb" aria-label="Next">${icon('next')}</button></span>` : '',
          right: `${icon('cloud')} All changes saved`
        })
      };
    }
  });

  /* ============================================================= SETTINGS */

  const SETTINGS_NAV = [
    { id: 'profile', label: 'Profile', icon: 'user', desc: 'How you appear to teammates and clients.' },
    { id: 'appearance', label: 'Appearance', icon: 'palette', desc: 'Color, glass and density for your Northwind workspace.' },
    { id: 'notifications', label: 'Notifications', icon: 'bell', desc: 'Choose what reaches your inbox, and when.' },
    { id: 'team', label: 'Team & members', icon: 'users', desc: 'Invite people and manage their roles.' },
    { id: 'security', label: 'Security', icon: 'shield', desc: 'Sign-in methods, sessions and workspace safety.' },
    { id: 'billing', label: 'Plan & billing', icon: 'chart', desc: 'Your plan, usage and invoices.' }
  ];

  function settingsSection(theme, id, ctx) {
    const g = (t, inner) => group(theme, t, inner);
    if (id === 'profile') {
      return `
        <div class="xpg-card pg-hero-card">
          ${avatar('Avery Chen', 0, 'is-xl')}
          <div><strong>Avery Chen</strong><span class="pg-muted">Creative director · Quinn Studio</span></div>
          <button type="button" class="xpg-btn" style="margin-left:auto">${icon('upload')} Change photo</button>
        </div>
        ${g('Personal details', `
          <div class="pg-form-grid">
            <label class="pg-field"><span>Full name</span><input class="xpg-input" value="Avery Chen"></label>
            <label class="pg-field"><span>Display name</span><input class="xpg-input" value="avery"></label>
            <label class="pg-field"><span>Email</span><input class="xpg-input" value="avery@quinnstudio.co"></label>
            <label class="pg-field"><span>Title</span><input class="xpg-input" value="Creative director"></label>
          </div>`)}
        ${g('Region', `
          ${setRow('Time zone', 'Used for due dates and reminders.', selCtl('tz', ['Pacific Time (US & Canada)', 'Eastern Time (US & Canada)', 'London', 'Tokyo'], 'Time zone'))}
          ${setRow('Language', '', selCtl('lang', ['English (US)', 'English (UK)', 'Deutsch', '日本語'], 'Language'))}
          ${setRow('Start of week', '', selCtl('week', ['Monday', 'Sunday'], 'Start of week'))}`)}`;
    }
    if (id === 'appearance') {
      const modeSel = pageState.form.appearance === 'auto' ? 'auto' : ctx.mode;
      return `
        ${g('Theme', `
          <div class="pg-mode-tiles">
            ${[['light', 'Light'], ['dark', 'Dark'], ['auto', 'Match system']].map(([m, l]) => `<button type="button" class="pg-mode-tile" data-pg-act="settings:mode:${m}" aria-pressed="${modeSel === m}">
              <span class="pg-mini-app is-${m}"><i></i><i></i><i></i></span>${l}</button>`).join('')}
          </div>`)}
        ${g('Accent color', `
          ${setRow('Accent', 'Used for primary buttons, selection and focus. Try one: it restyles this whole studio preview.', `<div class="pg-swatches">${theme.swatches.map(hex => `<button type="button" class="pg-swatch" style="--c:${hex}" data-pg-act="settings:accent:${hex}" aria-label="Accent ${hex}" aria-pressed="${ctx.accent.toLowerCase() === hex.toLowerCase()}"></button>`).join('')}</div>`)}`)}
        ${g('Glass & density', `
          ${setRow('Transparency effects', 'Headers and side navigation show a frosted view of the backdrop.', swCtl('transparency', 'Transparency effects', true))}
          ${setRow('Glass intensity', 'How strongly the backdrop tints app chrome.', slider('glass', 0, 100, 72, '%', 'Glass intensity'))}
          ${setRow('Interface density', '', selCtl('density', ['Comfortable', 'Compact', 'Spacious'], 'Interface density'))}
          ${setRow('Reduce motion', 'Turn off springy lenses and transitions.', swCtl('motion', 'Reduce motion'))}
          ${setRow('', '', cbCtl('cleartype', 'Show keyboard shortcut hints', true))}`)}`;
    }
    if (id === 'notifications') {
      const rows = [['n_mention', 'Mentions & replies', 'When someone @mentions you or replies to your comment.', true], ['n_approve', 'Approvals', 'When a client approves or requests changes.', true], ['n_assign', 'Assignments', 'When a task is assigned to you.', true], ['n_digest', 'Weekly studio summary', 'Every Monday at 9:00 AM.', false]];
      return `
        ${g('Email', `
          ${setRow('Email digest', 'Bundle low-priority updates into one email.', selCtl('digest', ['Hourly', 'Daily at 8:00 AM', 'Never'], 'Email digest', 'Daily at 8:00 AM'))}
          ${rows.map(([k, l, d, def]) => setRow(l, d, swCtl(k, l, def))).join('')}`)}
        ${g('In the browser', `
          ${setRow('Push notifications', 'Show alerts even when Northwind is in a background tab.', swCtl('push', 'Push notifications', true))}
          <div class="pg-set-row pg-set-checks">${cbCtl('n_sound', 'Play a sound')}${cbCtl('n_preview', 'Show message previews', true)}</div>`)}`;
    }
    if (id === 'team') {
      const people = [['Avery Chen', 0, 'avery@quinnstudio.co', 'Owner'], ['Mara Quinn', 1, 'mara@quinnstudio.co', 'Admin'], ['Jun Park', 2, 'jun@quinnstudio.co', 'Editor'], ['Lena Ortiz', 3, 'lena@halcyon.design', 'Client'], ['Theo Grant', 4, 'theo@quinnstudio.co', 'Editor']];
      return `
        ${g('Invite people', `<div class="pg-invite"><input class="xpg-input" placeholder="name@company.com, separated by commas" aria-label="Invite emails">${selCtl('inviteRole', ['Editor', 'Admin', 'Client'], 'Role')}<button type="button" class="xpg-btn xpg-btn-primary">${icon('send')} Send invites</button></div>`)}
        ${g('Members · 7 of 10 seats', `<div class="xpg-table-wrap"><table class="xpg-table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
          <tbody>${people.map(([n, t, e, r]) => `<tr><td><span class="pg-cell-user">${avatar(n, t, 'is-sm')}${n}</span></td><td class="pg-muted">${e}</td>
            <td>${r === 'Owner' ? '<span class="xpg-badge">Owner</span>' : `<select class="xpg-select pg-select-sm" aria-label="Role for ${n}">${['Admin', 'Editor', 'Client'].map(o => `<option ${o === r ? 'selected' : ''}>${o}</option>`).join('')}</select>`}</td>
            <td style="text-align:right">${r === 'Owner' ? '' : `<button type="button" class="xpg-btn xpg-btn-ghost pg-btn-sm">Remove</button>`}</td></tr>`).join('')}</tbody>
        </table></div>`)}`;
    }
    if (id === 'security') {
      const sessions = [['Chrome on macOS', 'Seattle, WA · This device', true], ['Safari on iPhone', 'Seattle, WA · 2 hours ago', false], ['Edge on Windows', 'Portland, OR · Dec 3', false]];
      return `
        ${g('Sign-in', `
          ${setRow('Password', 'Last changed 4 months ago.', `<button type="button" class="xpg-btn">${icon('lock')} Change password</button>`)}
          ${setRow('Two-factor authentication', 'Require a code from your authenticator app.', swCtl('twofa', 'Two-factor authentication', true))}
          ${setRow('Single sign-on', 'Members sign in with Google Workspace.', `<span class="xpg-badge" data-tone="ready">Enabled</span>`)}`)}
        ${g('Active sessions', sessions.map(([d, w, cur]) => setRow(d, w, cur ? '<span class="xpg-badge">Current</span>' : '<button type="button" class="xpg-btn xpg-btn-ghost pg-btn-sm">Sign out</button>', appIcon('globe', cur ? 0 : 1, 'is-sm'))).join(''))}
        ${g('Danger zone', `
          ${setRow('Delete workspace', 'Permanently delete Quinn Studio, its projects and files.', `<button type="button" class="xpg-btn xpg-btn-danger">${icon('trash')} Delete workspace</button>`)}`)}`;
    }
    // billing
    return `
      <div class="xpg-card pg-hero-card">
        ${appIcon('zap', 0, 'is-xl')}
        <div><strong>Team plan · $12 per seat / month</strong><span class="pg-muted">Renews January 7, 2027 · Visa ending 4417</span></div>
        <button type="button" class="xpg-btn xpg-btn-primary" style="margin-left:auto" data-pg-goto="checkout">${icon('zap')} Upgrade to Studio</button>
      </div>
      ${g('Usage', `
        <div class="pg-set-stack">
          <div class="pg-src-row"><strong>Seats</strong><span class="pg-muted pg-mono">7 of 10</span></div>
          <div class="xpg-progress" role="progressbar" aria-label="Seats used" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"><div class="xpg-progress-fill" style="--progress:70%"></div></div>
          <div class="pg-src-row"><strong>Storage</strong><span class="pg-muted pg-mono">412 GB of 1 TB</span></div>
          <div class="xpg-progress" role="progressbar" aria-label="Storage used" aria-valuenow="41" aria-valuemin="0" aria-valuemax="100"><div class="xpg-progress-fill" style="--progress:41%"></div></div>
        </div>`)}
      ${g('Invoices', `
        <div class="xpg-table-wrap"><table class="xpg-table">
          <thead><tr><th>Date</th><th>Description</th><th style="text-align:right">Amount</th><th>Status</th><th></th></tr></thead>
          <tbody>
            ${[['Dec 7, 2026', '$84.00', 'Paid'], ['Nov 7, 2026', '$84.00', 'Paid'], ['Oct 7, 2026', '$72.00', 'Paid']].map(([d, a, s]) => `<tr><td>${d}</td><td>Team plan · monthly</td><td class="pg-mono" style="text-align:right">${a}</td><td><span class="xpg-badge" data-tone="ready">${s}</span></td><td style="text-align:right"><button type="button" class="xpg-btn xpg-btn-ghost pg-btn-sm">${icon('download')} PDF</button></td></tr>`).join('')}
          </tbody>
        </table></div>`)}`;
  }

  registerPage({
    id: 'settings', label: 'Settings', icon: 'gear', order: 80, path: '/settings', kind: 'app',
    nav: { label: 'Settings', icon: 'gear', group: 'Knowledge' },
    actions: {
      section(id, e, ctx) { ctx.state.settingsSection = id; },
      mode(m, e, ctx) {
        pageState.form.appearance = m;
        const resolved = m === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : m;
        emit('xpg-set-mode', { mode: resolved });
        return false;
      },
      accent(hex, e, ctx) { emit('xpg-set-accent', { themeId: ctx.theme.id, hex }); return false; }
    },
    render(theme, ctx) {
      const sec = SETTINGS_NAV.find(s => s.id === ctx.state.settingsSection) || SETTINGS_NAV[1];
      return `<div class="pg-settings">
          <aside class="pg-pane pg-settings-nav">
            ${searchField('Find a setting')}
            <div class="pg-vnav">
              ${SETTINGS_NAV.map(s => `<button type="button" class="xpg-nav-item" data-pg-act="settings:section:${s.id}" ${s.id === sec.id ? 'aria-current="page"' : ''}>${icon(s.icon)} ${s.label}</button>`).join('')}
            </div>
          </aside>
          <div class="pg-settings-main">
            <div class="pg-settings-scroll" data-keep-scroll="settings">
              <header class="pg-set-head">
                <span class="pg-crumb pg-muted">Settings ${icon('chevronRight')} ${esc(sec.label)}</span>
                <h2>${esc(sec.label)}</h2>
                <p class="pg-muted">${esc(sec.desc)}</p>
              </header>
              ${settingsSection(theme, sec.id, ctx)}
            </div>
            <div class="pg-actionbar">
              <span class="pg-muted pg-small">${icon('info')} Changes apply to everyone in Quinn Studio.</span>
              <span class="pg-spacer"></span>
              <button type="button" class="xpg-btn xpg-btn-ghost">Discard</button>
              <button type="button" class="xpg-btn xpg-btn-primary">Save changes</button>
            </div>
          </div>
        </div>`;
    }
  });

  /* ============================================================== WEBSITE */

  const PLANS = [
    { name: 'Free', m: 0, y: 0, blurb: 'For freelancers getting started', features: ['3 active projects', '10 GB asset library', 'Client sharing links'], cta: 'Start free' },
    { name: 'Team', m: 12, y: 10, blurb: 'Per seat, for growing studios', features: ['Unlimited projects', '1 TB asset library', 'Client portals & approvals', 'Team chat and docs'], cta: 'Try Team free for 14 days', featured: true },
    { name: 'Studio', m: 24, y: 19, blurb: 'Per seat, for established agencies', features: ['10 TB + version history', 'Custom domains & branding', 'SSO and audit logs', 'Priority support'], cta: 'Talk to sales' }
  ];
  const FEATURES = [
    ['chart', 0, 'Projects that run themselves', 'Boards, timelines and budgets that stay in sync with the work, not the other way around.'],
    ['users', 1, 'Client portals', 'Share proofs, collect approvals and invoices in one branded space your clients will actually use.'],
    ['image', 2, 'An asset library that sees', 'Full-resolution originals with search that understands “warm aerial shots from June”.'],
    ['checkCircle', 3, 'Proofing & approvals', 'Pin comments to pixels, compare versions side by side, and approve in a click.'],
    ['send', 4, 'Chat where the work is', 'Conversations live next to the files, tasks and decisions they’re about.'],
    ['file', 0, 'A handbook for everything', 'Processes, brand guides and onboarding docs your whole studio can find.']
  ];

  registerPage({
    id: 'website', label: 'Marketing site', icon: 'globe', order: 110, path: 'northwind.co', kind: 'standalone',
    actions: { billing(i, e, ctx) { ctx.state.billingYearly = i === '1'; } },
    render(theme, ctx) {
      const yearly = !!ctx.state.billingYearly;
      const site = `
        <section class="pg-hero">
          <div class="pg-hero-copy">
            <span class="xpg-badge" data-tone="ready">New · Client portals with approvals</span>
            <h1>The workspace for creative studios.</h1>
            <p class="pg-lead">Northwind brings projects, client approvals, your asset library and team chat into one calm place, so your studio spends its time on the work.</p>
            <div class="pg-hero-ctas">
              <button type="button" class="xpg-btn xpg-btn-primary pg-btn-lg" data-pg-goto="signin">Start free</button>
              <button type="button" class="xpg-btn pg-btn-lg">${icon('play')} Watch the 2-minute tour</button>
            </div>
            <div class="pg-proof">
              <span class="pg-avatar-stack">${['Mara Quinn', 'Jun Park', 'Lena Ortiz', 'Theo Grant'].map((n, i) => avatar(n, i + 1, 'is-sm')).join('')}</span>
              <span><span class="pg-stars">${[0, 1, 2, 3, 4].map(() => icon('starFill')).join('')}</span><br>Trusted by 4,000+ studios</span>
            </div>
          </div>
          <div class="pg-hero-art">
            <div class="xpg-optic-photo">
              <img src="assets/meadow.jpg" alt="Aerial photo of flower fields">
              <span class="xpg-photo-lens">
                <span class="xpg-photo-filter" aria-hidden="true"><span class="xpg-photo-sample"><img src="assets/meadow.jpg" alt=""></span></span>
                <button type="button" class="xpg-photo-action">${icon('checkCircle')} Approve</button>
              </span>
            </div>
            <div class="xpg-card pg-float pg-float-sync">
              <div class="pg-float-row">${appIcon('checkCircle', 1, 'is-sm')}<div><strong>Bloom campaign</strong><span class="pg-muted pg-small">3 of 5 approvals</span></div></div>
              <div class="xpg-progress" role="progressbar" aria-label="Approvals" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"><div class="xpg-progress-fill" style="--progress:60%"></div></div>
            </div>
            <div class="xpg-card pg-float pg-float-share">
              ${avatar('Lena Ortiz', 3, 'is-sm')}
              <span class="pg-small"><strong>Lena approved 12 selects</strong><br><span class="pg-muted">Halcyon Design · just now</span></span>
            </div>
          </div>
        </section>
        <section class="pg-logos" aria-label="Customers">
          <span class="pg-small pg-muted">Studios running on Northwind</span>
          <span class="pg-logo" style="font-family:Georgia,serif;font-style:italic">Quinn Studio</span>
          <span class="pg-logo" style="letter-spacing:.2em;text-transform:uppercase;font-size:14px">Lumen</span>
          <span class="pg-logo" style="font-family:var(--xpg-font-mono)">halcyon_</span>
          <span class="pg-logo" style="font-weight:300">Field<b>note</b></span>
          <span class="pg-logo" style="font-family:'Trebuchet MS',sans-serif">Arcadia</span>
        </section>
        <section class="pg-section">
          <div class="pg-section-head"><span class="pg-eyebrow">Why Northwind</span><h2>Everything your studio runs on</h2><p class="pg-muted">Replace the patchwork of boards, drives, chat and invoicing tools with one workspace your clients can join too.</p></div>
          <div class="pg-feat-grid">${FEATURES.map(([ic, t, h, p]) => `<div class="xpg-card pg-feat">${appIcon(ic, t, 'is-lg')}<h3>${h}</h3><p class="pg-muted">${p}</p></div>`).join('')}</div>
        </section>
        <section class="pg-section pg-section-alt">
          <div class="pg-section-head"><span class="pg-eyebrow">Pricing</span><h2>Simple plans that grow with you</h2>
            ${tabs(['Monthly', 'Yearly · save 20%'], yearly ? 1 : 0, 'website:billing', 'width:280px;margin-top:6px')}
          </div>
          <div class="pg-plans">
            ${PLANS.map(p => `<div class="xpg-card pg-plan ${p.featured ? 'is-featured' : ''}">
              ${p.featured ? '<span class="pg-plan-badge">Most popular</span>' : ''}
              <div><h3>${p.name}</h3><span class="pg-muted pg-small">${p.blurb}</span></div>
              <div class="pg-price">$${yearly ? p.y : p.m}<small>/ month${yearly && p.y ? ', billed yearly' : ''}</small></div>
              <ul class="pg-checks">${p.features.map(f => `<li>${icon('check')}${f}</li>`).join('')}</ul>
              <button type="button" class="xpg-btn ${p.featured ? 'xpg-btn-primary' : ''} pg-btn-block" data-pg-goto="${p.name === 'Studio' ? 'checkout' : 'signin'}">${p.cta}</button>
            </div>`).join('')}
          </div>
        </section>
        <section class="pg-section">
          <figure class="xpg-card pg-quote">
            <img src="assets/facet.jpg" alt="">
            <div>
              <blockquote>“We moved eleven years of client work into Northwind over a weekend. Approvals that took a week now take an afternoon.”</blockquote>
              <figcaption class="pg-cell-user">${avatar('Mara Quinn', 1, 'is-md')}<span><strong>Mara Quinn</strong><br><span class="pg-muted pg-small">Founder, Quinn Studio</span></span></figcaption>
            </div>
          </figure>
        </section>
        <section class="pg-cta">
          <div><h2>Bring your studio together</h2><p>Free for up to 3 projects. No credit card required.</p></div>
          <form class="pg-cta-form" onsubmit="return false"><input class="xpg-input" type="email" placeholder="you@studio.com" aria-label="Email"><button type="button" class="xpg-btn xpg-btn-default" data-pg-goto="signin">Create account</button></form>
        </section>
        <footer class="pg-site-foot">
          <div class="pg-foot-cols">
            <div><span class="pg-site-logo">${appIcon('zap', 0, 'is-sm')}Northwind</span><p class="pg-muted pg-small" style="margin-top:8px">The workspace for creative studios.<br>Made in Seattle.</p></div>
            ${[['Product', ['Projects', 'Client portals', 'Asset library', 'Pricing']], ['Company', ['About', 'Careers', 'Press', 'Contact']], ['Resources', ['Help center', 'Guides', 'Status', 'Privacy']]].map(([h, links]) => `<div><h5>${h}</h5>${links.map(l => `<a href="#" onclick="return false">${l}</a>`).join('')}</div>`).join('')}
          </div>
          <div class="pg-foot-base"><span>© 2026 Northwind, Inc.</span><span>Terms · Privacy · Cookies</span></div>
        </footer>`;
      return S.app(theme, {
        appbar: S.appbar(theme, {
          home: 'website',
          links: ['Product', 'Customers', 'Pricing', 'Docs'].map((l, i) => `<a href="#" onclick="return false" ${i === 0 ? 'aria-current="page"' : ''}>${l}</a>`).join(''),
          search: '', actions: [], user: '',
          end: `<button type="button" class="xpg-btn xpg-btn-ghost" data-pg-goto="signin">Sign in</button><button type="button" class="xpg-btn xpg-btn-primary" data-pg-goto="signin">Start free</button>`
        }),
        main: `<div class="pg-site" data-keep-scroll="site">${site}</div>`,
        mainClass: 'is-flush'
      });
    }
  });

  /* ========================================================== VIEW SHELL */

  function pagePath(page) {
    const p = page.path || `/${page.id}`;
    return p.includes('.') && !p.startsWith('/') ? p : `app.northwind.co${p}`;
  }

  function renderPagesView({ themes, active, mode, backdrop, getDraft }) {
    if (!getPage(pageState.page)) pageState.page = REGISTRY[0]?.id;
    const page = getPage(pageState.page);
    const layout = pageState.layout;
    const bar = `<div class="pages-bar">
      <div class="pages-picker" role="tablist" aria-label="Page">
        ${REGISTRY.map(p => `<button type="button" role="tab" data-pages-pick="${p.id}" aria-selected="${p.id === page.id}">${icon(p.icon)}${esc(p.label)}</button>`).join('')}
      </div>
      <div class="pages-picker" role="group" aria-label="Layout">
        ${LAYOUTS.map(l => `<button type="button" data-pages-layout="${l.id}" aria-pressed="${l.id === layout}">${l.label}</button>`).join('')}
      </div>
    </div>`;

    const browser = (theme, m, caption = '') => {
      const d = getDraft(theme.id);
      return `<div class="pages-browser">
        <div class="pages-browser-bar">
          <span class="pages-browser-nav">${icon('prev')}${icon('next')}${icon('refresh')}</span>
          <span class="pages-browser-url">${icon('lock')}${esc(pagePath(page))}</span>
          ${caption}
        </div>
        <div class="pages-browser-viewport">${renderPageCanvas(theme, { page: page.id, mode: m, tuning: d.tuning, accent: d.accent, backdrop })}</div>
      </div>`;
    };
    const thumb = (theme, m, label, sub, isActive) => `<figure class="page-thumb">
      <figcaption class="page-thumb-head ${isActive ? 'is-active' : ''}">
        <span class="page-thumb-name">${esc(label)}</span>
        <span class="page-thumb-sub">${esc(sub)}</span>
        <button type="button" class="ui-btn" data-pages-open="${esc(theme.id)}" data-pages-open-mode="${m}">Open →</button>
      </figcaption>
      <div class="page-thumb-viewport"><div class="page-thumb-scale">${browser(theme, m)}</div></div>
    </figure>`;

    let content;
    if (layout === 'all') {
      content = `<div class="pages-grid">${themes.map(t => thumb(t, mode, t.name, t.tagline, t.id === active.id)).join('')}</div>`;
    } else if (layout === 'split') {
      content = `<div class="pages-grid is-split">${['light', 'dark'].map(m => thumb(active, m, `${active.name} · ${m === 'light' ? 'Light' : 'Dark'}`, active.tagline, m === mode)).join('')}</div>`;
    } else {
      content = `<div class="pages-focus">${browser(active, mode)}</div>
        <p class="pages-hint">Interactive preview: click around, the side navigation switches pages. Press <kbd>[</kbd> / <kbd>]</kbd> to cycle themes; Material Lab sliders update live.</p>`;
    }
    return `<div class="pages-view" data-layout="${layout}">${bar}${content}</div>`;
  }

  function fitPageThumbs(rootEl) {
    rootEl.querySelectorAll('.page-thumb-viewport').forEach(vp => {
      const w = vp.clientWidth;
      if (w) vp.style.setProperty('--thumb-zoom', (w / DESIGN_WIDTH).toFixed(4));
    });
  }

  /* ========================================================== INTERACTION */

  function hydratePages(rootEl) {
    activeRoot = rootEl;
    if (rootEl._xpgPagesHydrated) return;
    rootEl._xpgPagesHydrated = true;
    const rerender = () => rootEl._xpgRerender && rootEl._xpgRerender();
    const changePage = () => emit('xpg-pages-change');

    rootEl.addEventListener('click', event => {
      const t = event.target;
      if (!t.closest('.pages-view')) return;
      let el;
      if ((el = t.closest('[data-pages-pick]'))) { pageState.page = el.dataset.pagesPick; return changePage(); }
      if ((el = t.closest('[data-pages-layout]'))) { pageState.layout = el.dataset.pagesLayout; return changePage(); }
      if ((el = t.closest('[data-pages-open]'))) {
        pageState.layout = 'focus';
        return emit('xpg-select-theme', { id: el.dataset.pagesOpen, mode: el.dataset.pagesOpenMode });
      }
      if ((el = t.closest('[data-pg-goto]'))) {
        if (getPage(el.dataset.pgGoto)) { pageState.page = el.dataset.pgGoto; changePage(); }
        return;
      }
      if ((el = t.closest('[data-pg-act]'))) {
        if (t.matches('input, select, textarea') && el !== t) return;
        const [pageId, action, ...rest] = el.dataset.pgAct.split(':');
        const page = getPage(pageId);
        const fn = page?.actions?.[action];
        if (!fn) return;
        const canvas = el.closest('.xpg-canvas');
        const theme = X.getTheme(canvas?.dataset.theme) || X.themes[0];
        const mode = canvas?.dataset.appearance || 'light';
        const ctx = { theme, mode, accent: theme.accent, uid: `${theme.id}-${mode}`, state: pageState, form: pageState.form, kit };
        if (fn(rest.join(':'), event, ctx) !== false) rerender();
      }
    });

    rootEl.addEventListener('input', event => {
      const t = event.target;
      if (!t.matches('[data-pg-range]')) return;
      const [min, max] = t.dataset.pgRange.split(',').map(Number);
      const v = Number(t.value);
      pageState.form[t.dataset.pgKey] = v;
      t.closest('.xpg-slider-wrap')?.style.setProperty('--frac', ((v - min) / (max - min)).toFixed(3));
      const out = t.closest('.xpg-slider-wrap')?.nextElementSibling;
      if (out?.matches('.pg-slider-out')) out.textContent = `${v}${t.dataset.pgSuffix || ''}`;
    });

    rootEl.addEventListener('change', event => {
      const t = event.target;
      if (!t.matches('[data-pg-key]')) return;
      pageState.form[t.dataset.pgKey] = t.type === 'checkbox' ? t.checked : t.value;
      if (t.type === 'radio') rerender();
    });
  }

  X.registerPage = registerPage;
  X.getPages = () => REGISTRY.slice();
  X.pageKit = kit;
  X.pageState = pageState;
  X.renderPageCanvas = renderPageCanvas;
  X.renderPagesView = renderPagesView;
  X.hydratePages = hydratePages;
  X.fitPageThumbs = fitPageThumbs;
})();

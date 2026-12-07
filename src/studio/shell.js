/* XPG Studio — Web App Shell
   Shared markup for the web-app chrome used by every specimen and page preview:
   .xpg-app > .xpg-appbar + .xpg-app-body > (.xpg-sidenav) + .xpg-app-main */
(function () {
  const X = window.XPG;
  const esc = X.esc;
  const icon = name => X.icon(name);

  const TONES = ['var(--pg-s1)', 'var(--pg-s2)', 'var(--pg-s3)', 'var(--pg-s4)', 'var(--pg-s5)'];
  const initials = name => String(name).split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();

  const avatar = (name, tone = 0, size = '') =>
    `<span class="pg-avatar ${size}" style="--pg-av:${TONES[tone % 5]}" aria-hidden="true">${esc(initials(name))}</span>`;

  const appIcon = (name, tone = 0, size = '') =>
    `<span class="pg-app-icon ${size}" style="--c:${TONES[tone % 5]}" aria-hidden="true">${icon(name)}</span>`;

  const searchField = (placeholder, extra = '') =>
    `<label class="xpg-search pg-search" ${extra}>${icon('search')}<input class="xpg-input" type="search" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}"></label>`;

  const ACTION_LABELS = { info: 'Help', bell: 'Notifications', gear: 'Settings', plus: 'Create' };

  function appbar(theme, opts = {}) {
    const {
      title = 'Northwind',
      meta = '',
      logo = 'zap',
      home = 'dashboard',
      links = '',
      search = 'Search Northwind…',
      actions = ['info', 'bell'],
      user = 'Avery Chen',
      end = '',
      minimal = false
    } = opts;
    return `<header class="xpg-appbar">
      <button type="button" class="xpg-appbar-brand" ${home ? `data-pg-goto="${home}"` : ''}>
        <span class="xpg-appbar-logo xpg-icon-chip">${icon(logo)}</span><span class="xpg-appbar-title">${esc(title)}</span>
      </button>
      ${meta ? `<span class="xpg-appbar-meta">${meta}</span>` : ''}
      ${links ? `<nav class="xpg-appbar-links" aria-label="Primary">${links}</nav>` : ''}
      <span class="xpg-appbar-spacer"></span>
      ${search && !minimal ? searchField(search) : ''}
      ${actions.length && !minimal ? `<div class="xpg-appbar-actions">${actions.map(a => `<button type="button" class="xpg-appbar-btn" aria-label="${ACTION_LABELS[a] || a}">${icon(a)}</button>`).join('')}</div>` : ''}
      ${end}
      ${user && !minimal ? avatar(user, 0) : ''}
    </header>`;
  }

  // groups: [{ head, items: [{ label, icon, attrs, current, count }] }]
  function sidenav(groups, foot = '') {
    return `<nav class="xpg-sidenav" aria-label="Sections">
      ${groups.map(g => `<div class="xpg-sidenav-group">
        ${g.head ? `<div class="xpg-sidenav-head">${esc(g.head)}</div>` : ''}
        <div class="xpg-sidenav-list">
          ${g.items.map(it => `<button type="button" class="xpg-nav-item" ${it.attrs || ''} ${it.current ? 'aria-current="page"' : ''}>${it.icon ? icon(it.icon) : ''}<span>${esc(it.label)}</span>${it.count != null && it.count !== '' ? `<span class="pg-count ${it.current || it.loud ? '' : 'is-quiet'}">${esc(it.count)}</span>` : ''}</button>`).join('')}
        </div>
      </div>`).join('')}
      ${foot ? `<div class="xpg-sidenav-foot">${foot}</div>` : ''}
    </nav>`;
  }

  function app(theme, { appbar: bar = '', sidenav: nav = '', main = '', mainClass = '', bottombar = '' }) {
    return `<div class="xpg-app" data-header-style="${theme.capabilities.headerStyle}" data-sidenav="${nav ? 'true' : 'false'}">
      ${bar}
      <div class="xpg-app-body">
        ${nav}
        <main class="xpg-app-main ${mainClass}">${main}${bottombar}</main>
      </div>
    </div>`;
  }

  function bottombar(theme, { left = '', center = '', right = '' } = {}) {
    const glass = theme.capabilities.glassBottomBar;
    return `<footer class="xpg-bottombar ${glass ? 'is-glass' : ''}"><span>${left}</span>${center ? `<span>${center}</span>` : ''}<span>${right}</span></footer>`;
  }

  // Page-preview palette: accent first, then the theme's other curated swatches
  function paletteStyle(theme, accent) {
    const active = accent || theme.accent;
    const others = theme.swatches.filter(h => h.toLowerCase() !== active.toLowerCase());
    while (others.length < 4) others.push(['#0f766e', '#6d28d9', '#b45309', '#be123c'][others.length]);
    return others.slice(0, 4).map((h, i) => `--pg-s${i + 2}:${h}`).join(';');
  }

  X.shell = { TONES, initials, avatar, appIcon, searchField, appbar, sidenav, app, bottombar, paletteStyle };
})();

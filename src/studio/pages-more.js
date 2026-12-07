/* XPG Studio — Page Previews, part 2
   Six Northwind web-app pages:
   - clients  (order 20, app): data table / admin CRUD with bulk actions & inspector drawer
   - projects (order 30, app): 4-column kanban board with card selection & quick add
   - chat     (order 50, app): team messaging with channels, DMs, grouped thread & composer
   - docs     (order 70, app): studio handbook with TOC tree, article, code, table, figure & right rail
   - checkout (order 90, standalone): Studio plan upgrade with stepper, payment form & order summary
   - signin   (order 100, standalone): framed auth card over theme backdrop with validation error state
   Registers pages through window.XPG.registerPage and uses window.XPG.pageKit. */
(function () {
  const X = window.XPG;
  if (!X) return;

  X.ICONS = X.ICONS || {};
  Object.assign(X.ICONS, {
    kanban: '<rect x="3.5" y="4" width="4.5" height="15" rx="1"/><rect x="9.75" y="4" width="4.5" height="10.5" rx="1"/><rect x="16" y="4" width="4.5" height="13" rx="1"/>',
    chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2z"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6.5 15h4"/>',
    hash: '<path d="M9.5 4 7.5 20M16.5 4l-2 16M4 9h16M3 15h16"/>',
    arrowUp: '<path d="M12 18V6m0 0-4.5 4.5M12 6l4.5 4.5"/>',
    arrowDown: '<path d="M12 6v12m0 0-4.5-4.5M12 18l4.5-4.5"/>',
    arrowLeft: '<path d="M18 12H6m0 0 4.5-4.5M6 12l4.5 4.5"/>',
    arrowRight: '<path d="M6 12h12m0 0-4.5-4.5M18 12l-4.5 4.5"/>',
    sort: '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"/>',
    thumbUp: '<path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zm0 0 3.2-6.4A1.5 1.5 0 0 1 13 5.3V9h5.3a2 2 0 0 1 2 2.3l-1.1 7A2 2 0 0 1 17.2 20H7"/>',
    thumbDown: '<path d="M7 13V4H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1zm0 0 3.2 6.4A1.5 1.5 0 0 0 13 18.7V15h5.3a2 2 0 0 0 2-2.3l-1.1-7A2 2 0 0 0 17.2 4H7"/>',
    alertTriangle: '<path d="M10.3 4.3 2.6 17.8A2 2 0 0 0 4.3 20.8h15.4a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17.2h.01"/>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 2.8 2.8"/><path d="M6.4 6.7C4 8.3 2.5 12 2.5 12s3.5 6.5 9.5 6.5a9.4 9.4 0 0 0 4.5-1.1"/><path d="M14.1 5.8A9.8 9.8 0 0 1 21.5 12s-1.2 2.3-3.2 4.1"/>',
    shieldCheck: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/><path d="m8.8 12.2 2.2 2.2 4.5-4.8"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16.5 6.5l2.5 2.5M14 9l2 2"/>',
    bold: '<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zm0 7h7a3.5 3.5 0 0 1 0 7H7z"/>',
    italic: '<path d="M10 5h7M7 19h7M14 5l-4 14"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13"/>',
    link: '<path d="M10 14a4 4 0 0 1 0-5.6l2.4-2.4a4 4 0 0 1 5.6 5.6l-1.5 1.5"/><path d="M14 10a4 4 0 0 1 0 5.6L11.6 18a4 4 0 0 1-5.6-5.6l1.5-1.5"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 10h.01M15 10h.01"/>',
    at: '<circle cx="12" cy="12" r="4"/><path d="M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.8 7.3"/>',
    minus: '<path d="M5 12h14"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevronLeft: '<path d="m15 6-6 6 6 6"/>',
    layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    reply: '<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6v1"/>'
  });

  if (typeof X.registerPage !== 'function') return;

  const K = () => X.pageKit || {};
  const esc = str => (typeof K().esc === 'function' ? K().esc(str) : X.esc(str));
  const ic = name => (typeof K().icon === 'function' ? K().icon(name) : (typeof X.icon === 'function' ? X.icon(name) : ''));
  const fv = (ctx, key, fallback) => {
    const kit = K();
    if (typeof kit.fv === 'function') return kit.fv(key, fallback);
    return ctx && ctx.form && key in ctx.form ? ctx.form[key] : fallback;
  };
  const money = n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const moneyWhole = n => '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });

  /* =========================================================================
     1. SIGN IN (standalone, order 100)
     ========================================================================= */
  function getSigninState(ctx) {
    return (ctx.state.signin ||= {
      showPass: false,
      hasError: true,
      ssoNotice: '',
      signedIn: false
    });
  }

  X.registerPage({
    id: 'signin',
    label: 'Sign in',
    icon: 'lock',
    order: 100,
    path: '/sign-in',
    kind: 'standalone',
    render(theme, ctx) {
      const kit = K();
      const st = getSigninState(ctx);
      const email = fv(ctx, 'signinEmail', 'avery@northwind.studio');
      const pass = fv(ctx, 'signinPass', 'northwind-24');
      const keep = Boolean(fv(ctx, 'signinKeep', true));
      const emailId = `pg-signin-email-${ctx.uid}`;
      const passId = `pg-signin-pass-${ctx.uid}`;
      const errId = `pg-signin-err-${ctx.uid}`;

      const topBar = typeof kit.appbar === 'function'
        ? kit.appbar(theme, ctx, {
            minimal: true,
            home: 'website',
            end: `<button type="button" class="xpg-btn xpg-btn-ghost pg-btn-sm" data-pg-goto="website">Back to northwind.co</button>
                  <button type="button" class="xpg-btn pg-btn-sm" data-pg-act="signin:create:open">Create account</button>`
          })
        : `<header class="pg-signin-bar">
             <span class="pg-signin-brand">${kit.appIcon ? kit.appIcon('zap', 0, 'is-sm') : ''}<strong>Northwind</strong></span>
             <button type="button" class="xpg-btn pg-btn-sm" data-pg-act="signin:create:open">Create account</button>
           </header>`;

      const feedbackBanner = st.signedIn
        ? `<div class="xpg-alert pg-signin-banner" role="status">
             ${ic('checkCircle')}
             <span>Credentials verified for <strong>${esc(email)}</strong>. Redirecting to Northwind Workspace…</span>
           </div>`
        : st.ssoNotice
          ? `<div class="xpg-alert pg-signin-banner" role="status">
               ${ic('key')}
               <span>${esc(st.ssoNotice)}</span>
             </div>`
          : '';

      return `<div class="pg-signin">
        ${topBar}
        <div class="pg-signin-stage">
          <div class="xpg-dialog pg-signin-card" role="region" aria-label="Sign in to Northwind">
            <div class="xpg-dialog-inner pg-signin-inner">
              <div class="pg-signin-head">
                <div class="pg-signin-mark">
                  ${kit.appIcon('zap', 0, 'is-lg')}
                  <span class="xpg-badge" data-tone="draft">Quinn Studio</span>
                </div>
                <h1 class="pg-signin-title">Sign in to Northwind</h1>
                <p class="pg-muted pg-signin-sub">Access brand libraries, client reviews, and studio schedules.</p>
              </div>

              ${feedbackBanner}

              <div class="pg-signin-sso">
                <button type="button" class="xpg-btn pg-signin-sso-btn" data-pg-act="signin:sso:google">
                  ${ic('globe')}
                  <span>Continue with Google</span>
                </button>
                <button type="button" class="xpg-btn pg-signin-sso-btn" data-pg-act="signin:sso:passkey">
                  ${ic('key')}
                  <span>Use Passkey / SSO</span>
                </button>
              </div>

              <div class="pg-signin-divider" role="separator">
                <span>or continue with work email</span>
              </div>

              <div class="pg-signin-form">
                <div class="pg-signin-field">
                  <label class="pg-signin-label" for="${emailId}">Work email</label>
                  <input
                    id="${emailId}"
                    class="xpg-input"
                    type="email"
                    value="${esc(email)}"
                    placeholder="name@studio.com"
                    autocomplete="username"
                    data-pg-key="signinEmail">
                </div>

                <div class="pg-signin-field ${st.hasError ? 'is-invalid' : ''}">
                  <div class="pg-signin-label-row">
                    <label class="pg-signin-label" for="${passId}">Password</label>
                    <button type="button" class="pg-link pg-small" data-pg-act="signin:forgot:link">Forgot password?</button>
                  </div>
                  <div class="pg-signin-pass-wrap">
                    <input
                      id="${passId}"
                      class="xpg-input ${st.hasError ? 'pg-signin-input-err' : ''}"
                      type="${st.showPass ? 'text' : 'password'}"
                      value="${esc(pass)}"
                      aria-invalid="${st.hasError ? 'true' : 'false'}"
                      ${st.hasError ? `aria-describedby="${errId}"` : ''}
                      data-pg-key="signinPass">
                    <button
                      type="button"
                      class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-signin-eye"
                      data-pg-act="signin:togglePass:now"
                      aria-label="${st.showPass ? 'Hide password' : 'Show password'}">
                      ${ic(st.showPass ? 'eyeOff' : 'eye')}
                    </button>
                  </div>
                  ${st.hasError ? `<div id="${errId}" class="pg-signin-error" role="alert">
                    ${ic('alertTriangle')}
                    <span>Incorrect password for <strong>${esc(email)}</strong>. Check caps lock or sign in with a passkey.</span>
                  </div>` : `<span class="pg-small pg-muted">Password format verified for single-studio sign-in.</span>`}
                </div>

                <div class="pg-signin-options">
                  <label class="xpg-check-label">
                    <input class="xpg-checkbox" type="checkbox" ${keep ? 'checked' : ''} data-pg-key="signinKeep">
                    <span>Keep me signed in for 30 days</span>
                  </label>
                </div>

                <button type="button" class="xpg-btn xpg-btn-primary pg-btn-block pg-btn-lg" data-pg-act="signin:submit:go">
                  ${ic('lock')}
                  <span>${st.hasError ? 'Try signing in again' : 'Sign in to workspace'}</span>
                </button>
              </div>

              <div class="pg-signin-switch">
                <span class="pg-muted">New to Northwind?</span>
                <button type="button" class="pg-link" data-pg-act="signin:create:open">Create a studio account</button>
              </div>
            </div>
          </div>
        </div>

        <footer class="pg-signin-footer">
          <div class="pg-signin-footer-pill">
            <span>© 2026 Northwind Studio Inc.</span>
            <span class="pg-signin-sep" aria-hidden="true">·</span>
            <span>Status: All systems operational</span>
            <span class="pg-signin-sep" aria-hidden="true">·</span>
            <button type="button" class="pg-link pg-small" data-pg-act="signin:legal:privacy">Privacy</button>
            <button type="button" class="pg-link pg-small" data-pg-act="signin:legal:terms">Terms</button>
            <button type="button" class="pg-link pg-small" data-pg-act="signin:legal:security">Security</button>
          </div>
        </footer>
      </div>`;
    },
    actions: {
      togglePass(_arg, _ev, ctx) {
        const st = getSigninState(ctx);
        st.showPass = !st.showPass;
      },
      submit(_arg, _ev, ctx) {
        const st = getSigninState(ctx);
        st.ssoNotice = '';
        if (st.hasError) {
          st.hasError = false;
          st.signedIn = true;
        } else {
          st.signedIn = false;
          st.hasError = true;
        }
      },
      sso(arg, _ev, ctx) {
        const st = getSigninState(ctx);
        st.hasError = false;
        st.signedIn = false;
        st.ssoNotice = arg === 'google'
          ? 'Google Workspace SSO handshake ready for northwind.studio.'
          : 'Waiting for hardware passkey or Touch ID verification…';
      },
      forgot(_arg, _ev, ctx) {
        const st = getSigninState(ctx);
        st.hasError = false;
        st.signedIn = false;
        st.ssoNotice = 'One-time recovery link queued for avery@northwind.studio.';
      },
      create(_arg, _ev, ctx) {
        const st = getSigninState(ctx);
        st.ssoNotice = 'Studio onboarding creates a 14-day free trial with up to 5 seats.';
      },
      legal(_arg, _ev, ctx) {
        const st = getSigninState(ctx);
        st.ssoNotice = 'Northwind SOC 2 Type II report and privacy policy are public in the Handbook.';
      }
    }
  });

  /* =========================================================================
     2. DOCS / HANDBOOK (app, order 70)
     ========================================================================= */
  const DOC_GROUPS = [
    {
      id: 'workflow',
      label: 'Studio Workflow',
      items: [
        { id: 'handoff', title: 'Client handoff checklist' },
        { id: 'delivery', title: 'Brand asset delivery' },
        { id: 'reviews', title: 'Review cycles & approvals' },
        { id: 'retention', title: 'Archival & retention' }
      ]
    },
    {
      id: 'tokens',
      label: 'Design Tokens',
      items: [
        { id: 'contrast', title: 'Color & contrast roles' },
        { id: 'type', title: 'Typography scale' },
        { id: 'elevation', title: 'Material & elevation' }
      ]
    },
    {
      id: 'api',
      label: 'Workspace API',
      items: [
        { id: 'webhooks', title: 'Webhook payloads' },
        { id: 'presets', title: 'Export presets' }
      ]
    }
  ];

  const DOC_ARTICLES = {
    delivery: {
      group: 'Studio Workflow',
      title: 'Brand asset delivery',
      updated: 'Updated Oct 12, 2026',
      readTime: '6 min read',
      owner: 'Mara Quinn',
      version: 'Verified v2.4',
      lead: 'Every client milestone in Northwind ships as a signed release bundle. Standardizing directory structure, ICC profiles, and naming conventions eliminates last-minute production drift across print, web, and motion teams.',
      calloutTitle: 'Release freeze rule',
      calloutBody: 'Lock the project milestone before generating a client archive so reviewers inspect an immutable snapshot instead of active working layers.',
      codeFile: 'northwind.release.json',
      codeLang: 'JSON',
      codeLines: [
        '{',
        '  "workspace": "quinn-studio",',
        '  "release": "solstice-fall-2026.4",',
        '  "colorSpace": { "web": "sRGB", "print": "CMYK" },',
        '  "targets": ["svg-clean", "webp-2x", "pdf-x4"],',
        '  "notify": ["mara@northwind.co", "lead@solstice.co"]',
        '}'
      ],
      tableRows: [
        ['Wordmark & marks', 'SVG + PDF/X-4', 'Vector / CMYK', '2 MB', 'Required', 'ready'],
        ['Web hero stills', 'AVIF + WebP @2x', 'sRGB IEC61966', '650 KB', 'Required', 'ready'],
        ['Editorial stills', 'TIFF 16-bit', 'Display P3', '45 MB', 'Review', 'review'],
        ['Social cutdowns', 'MP4 (H.265)', 'Rec. 709', '28 MB', 'Optional', 'draft']
      ],
      figureSrc: 'assets/meridian.jpg',
      figureCaption: 'Figure 1 — Exported editorial hero plate at 2× sRGB showing Northwind safe-crop framing and tonal balance.',
      anchors: [
        { id: 'structure', label: 'Export structure & naming' },
        { id: 'formats', label: 'Asset formats by channel' },
        { id: 'framing', label: 'Visual review framing' },
        { id: 'signoff', label: 'Sign-off & retention' }
      ],
      prev: { id: 'handoff', title: 'Client handoff checklist' },
      next: { id: 'reviews', title: 'Review cycles & approvals' }
    },
    handoff: {
      group: 'Studio Workflow',
      title: 'Client handoff checklist',
      updated: 'Updated Oct 9, 2026',
      readTime: '4 min read',
      owner: 'Priya Shah',
      version: 'Verified v2.4',
      lead: 'Before transferring ownership of a finished brand kit or web prototype, run this five-point verification with both the account producer and lead designer.',
      calloutTitle: 'License audit required',
      calloutBody: 'Confirm every display typeface and photographic stock seat is transferred to the client billing entity before closing the retainer sprint.',
      codeFile: 'handoff-check.sh',
      codeLang: 'Shell',
      codeLines: [
        'nw release verify --project solstice-q4 \\',
        '  --check-fonts \\',
        '  --check-contrast AA \\',
        '  --bundle ./dist/solstice-handoff.zip'
      ],
      tableRows: [
        ['Font licenses', 'OTF + WOFF2', 'Client entity', '12 MB', 'Required', 'ready'],
        ['Token stylesheet', 'CSS + DTCG JSON', 'UTF-8', '84 KB', 'Required', 'ready'],
        ['Figma master file', '.fig snapshot', 'Read-only link', '68 MB', 'Review', 'review'],
        ['Archive manifest', 'SHA-256 index', 'Plain text', '16 KB', 'Required', 'ready']
      ],
      figureSrc: 'assets/facet.jpg',
      figureCaption: 'Figure 1 — Specimen calibration plate bundled in every Northwind design-system handoff package.',
      anchors: [
        { id: 'structure', label: 'Verification sequence' },
        { id: 'formats', label: 'Required handoff artifacts' },
        { id: 'framing', label: 'Calibration plate' },
        { id: 'signoff', label: 'Client sign-off' }
      ],
      prev: null,
      next: { id: 'delivery', title: 'Brand asset delivery' }
    },
    reviews: {
      group: 'Studio Workflow',
      title: 'Review cycles & approvals',
      updated: 'Updated Oct 14, 2026',
      readTime: '5 min read',
      owner: 'Jun Park',
      version: 'In review v2.5',
      lead: 'Structured critique rounds keep creative studio work moving on schedule. Northwind tracks every round with explicit approvers, timestamped visual annotations, and automated SLA reminders.',
      calloutTitle: 'Two-round scope guard',
      calloutBody: 'Every deliverable includes two consolidated revision rounds. Additional rounds require an addendum approved by the studio producer.',
      codeFile: 'review-policy.json',
      codeLang: 'JSON',
      codeLines: [
        '{',
        '  "defaultRounds": 2,',
        '  "turnaroundHours": 48,',
        '  "requiredApprovers": ["creative-director", "client-lead"],',
        '  "autoLockOnApproval": true',
        '}'
      ],
      tableRows: [
        ['Round 1 — Direction', 'Async board + loom', 'Creative lead', '48 hrs', 'Required', 'ready'],
        ['Round 2 — Polish', 'Annotated frames', 'Client + Design', '48 hrs', 'Review', 'review'],
        ['Final Sign-off', 'Signed manifest', 'Producer', '24 hrs', 'Required', 'ready'],
        ['Post-launch patch', 'Hotfix branch', 'Engineering', '12 hrs', 'Optional', 'draft']
      ],
      figureSrc: 'assets/relay.jpg',
      figureCaption: 'Figure 1 — Side-by-side color grading comparison used during Round 2 client review sessions.',
      anchors: [
        { id: 'structure', label: 'Critique cadence' },
        { id: 'formats', label: 'Approval gates' },
        { id: 'framing', label: 'Comparison view' },
        { id: 'signoff', label: 'Escalation path' }
      ],
      prev: { id: 'delivery', title: 'Brand asset delivery' },
      next: null
    }
  };

  function getDocsState(ctx) {
    return (ctx.state.docs ||= {
      docId: 'delivery',
      collapsed: { api: false },
      activeAnchor: 'structure',
      copied: false,
      vote: null
    });
  }

  X.registerPage({
    id: 'docs',
    label: 'Docs',
    icon: 'book',
    order: 70,
    path: '/handbook/brand-asset-delivery',
    kind: 'app',
    nav: { label: 'Handbook', icon: 'book', group: 'Knowledge' },
    render(theme, ctx) {
      const kit = K();
      const st = getDocsState(ctx);
      const art = DOC_ARTICLES[st.docId] || DOC_ARTICLES.delivery;
      const tocFilter = String(fv(ctx, 'docsSearch', '')).trim().toLowerCase();

      const tocHtml = DOC_GROUPS.map(g => {
        const isClosed = Boolean(st.collapsed[g.id]);
        const filteredItems = tocFilter
          ? g.items.filter(it => it.title.toLowerCase().includes(tocFilter))
          : g.items;
        if (tocFilter && !filteredItems.length) return '';
        return `<div class="pg-docs-group">
          <button type="button" class="pg-docs-group-btn" data-pg-act="docs:toggleGroup:${g.id}" aria-expanded="${!isClosed}">
            ${ic(isClosed ? 'chevronRight' : 'chevronDown')}
            <span>${esc(g.label)}</span>
            <span class="pg-count is-quiet">${filteredItems.length}</span>
          </button>
          ${isClosed ? '' : `<div class="pg-docs-group-list">
            ${filteredItems.map(it => {
              const active = it.id === st.docId;
              const available = Boolean(DOC_ARTICLES[it.id]);
              return `<button type="button" class="xpg-nav-item pg-docs-toc-item"
                data-pg-act="docs:select:${available ? it.id : 'delivery'}"
                ${active ? 'aria-current="page"' : ''}>
                ${ic('file')}
                <span>${esc(it.title)}</span>
              </button>`;
            }).join('')}
          </div>`}
        </div>`;
      }).join('');

      const codeHtml = art.codeLines.map((line, idx) =>
        `<div class="pg-docs-code-line"><span class="pg-docs-ln">${idx + 1}</span><span>${esc(line)}</span></div>`
      ).join('');

      return {
        mainClass: 'pg-docs-shell',
        main: `<div class="pg-docs">
          <aside class="pg-pane pg-docs-toc" data-keep-scroll="docs-toc" aria-label="Handbook navigation">
            <div class="pg-docs-toc-head">
              <strong>Northwind Handbook</strong>
              <span class="xpg-badge" data-tone="draft">v2.4</span>
            </div>
            <label class="pg-search pg-docs-search">
              ${ic('search')}
              <input class="xpg-input" type="search" value="${esc(fv(ctx, 'docsSearch', ''))}" placeholder="Filter topics…" aria-label="Filter topics" data-pg-key="docsSearch">
            </label>
            <nav class="pg-docs-tree">${tocHtml}</nav>
          </aside>

          <article class="pg-scroll pg-docs-article" data-keep-scroll="docs-article">
            <div class="pg-docs-prose">
              <nav class="xpg-breadcrumbs" aria-label="Breadcrumb">
                <button type="button" data-pg-act="docs:select:delivery">Handbook</button>
                <span class="pg-muted" aria-hidden="true">/</span>
                <button type="button" data-pg-act="docs:select:delivery">${esc(art.group)}</button>
                <span class="pg-muted" aria-hidden="true">/</span>
                <span aria-current="page"><strong>${esc(art.title)}</strong></span>
              </nav>

              <header class="pg-docs-header">
                <div class="pg-docs-title-row">
                  <h1>${esc(art.title)}</h1>
                  <span class="xpg-badge" data-tone="ready">${esc(art.version)}</span>
                </div>
                <div class="pg-docs-meta pg-muted pg-small">
                  <span>${ic('clock')} ${esc(art.updated)}</span>
                  <span>·</span>
                  <span>${esc(art.readTime)}</span>
                  <span>·</span>
                  <span>Maintainer: <strong>${esc(art.owner)}</strong></span>
                </div>
                <p class="pg-docs-lead">${esc(art.lead)}</p>
              </header>

              <section class="pg-docs-section" id="docs-sec-structure-${ctx.uid}">
                <h2>${esc(art.anchors[0].label)}</h2>
                <p>Package deliverables under a single root folder named <code class="pg-docs-inline-code">client-slug_milestone_YYYYMMDD</code>. Keep source working files in <code class="pg-docs-inline-code">/01-source</code> and export client-ready finals into <code class="pg-docs-inline-code">/02-exports</code> with flat lowercase filenames.</p>

                <div class="xpg-alert pg-docs-callout" role="note">
                  ${ic('info')}
                  <div>
                    <strong>${esc(art.calloutTitle)}:</strong> ${esc(art.calloutBody)}
                  </div>
                </div>

                <div class="pg-docs-code">
                  <div class="pg-docs-code-head">
                    <span class="pg-mono">${esc(art.codeFile)}</span>
                    <div class="pg-docs-code-actions">
                      <span class="xpg-badge" data-tone="draft">${esc(art.codeLang)}</span>
                      <button type="button" class="xpg-btn pg-btn-sm" data-pg-act="docs:copy:code">
                        ${ic(st.copied ? 'check' : 'copy')}
                        <span>${st.copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                  <pre class="pg-docs-pre"><code>${codeHtml}</code></pre>
                </div>
              </section>

              <section class="pg-docs-section" id="docs-sec-formats-${ctx.uid}">
                <h2>${esc(art.anchors[1].label)}</h2>
                <p>Verify every export channel meets the target color space and file-size ceiling before uploading to the client review portal.</p>
                <div class="xpg-table-wrap">
                  <table class="xpg-table">
                    <thead>
                      <tr>
                        <th>Deliverable</th>
                        <th>Format</th>
                        <th>Color profile</th>
                        <th>Ceiling</th>
                        <th>Requirement</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${art.tableRows.map(r => `<tr>
                        <td><strong>${esc(r[0])}</strong></td>
                        <td class="pg-mono">${esc(r[1])}</td>
                        <td>${esc(r[2])}</td>
                        <td class="pg-mono">${esc(r[3])}</td>
                        <td><span class="xpg-badge" data-tone="${r[5]}">${esc(r[4])}</span></td>
                      </tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </section>

              <section class="pg-docs-section" id="docs-sec-framing-${ctx.uid}">
                <h2>${esc(art.anchors[2].label)}</h2>
                <p>Export a single hero contact sheet alongside the archive so stakeholders can verify crop safety and tonal balance directly in the browser without downloading raw TIFF plates.</p>
                <figure class="pg-docs-figure">
                  <img src="${esc(art.figureSrc)}" alt="${esc(art.figureCaption)}">
                  <figcaption class="pg-small pg-muted">${esc(art.figureCaption)}</figcaption>
                </figure>
              </section>

              <section class="pg-docs-section" id="docs-sec-signoff-${ctx.uid}">
                <h2>${esc(art.anchors[3].label)}</h2>
                <p>Once the client lead marks the release approved, Northwind pins the SHA-256 manifest to the project archive and retains full-resolution masters for 36 months under standard studio terms.</p>
              </section>

              <div class="xpg-card pg-docs-feedback">
                <div class="pg-docs-feedback-text">
                  <strong>Was this page helpful?</strong>
                  <span class="pg-small pg-muted">${
                    st.vote === 'yes'
                      ? 'Thanks — marked helpful and shared with ' + art.owner + '.'
                      : st.vote === 'no'
                        ? 'Feedback recorded — we will flag this section for review.'
                        : 'Help the studio ops team keep these guidelines accurate.'
                  }</span>
                </div>
                <div class="pg-docs-feedback-btns">
                  <button type="button" class="xpg-btn pg-btn-sm ${st.vote === 'yes' ? 'xpg-btn-primary' : ''}" data-pg-act="docs:vote:yes">
                    ${ic('thumbUp')}<span>Yes</span>
                  </button>
                  <button type="button" class="xpg-btn pg-btn-sm ${st.vote === 'no' ? 'xpg-btn-primary' : ''}" data-pg-act="docs:vote:no">
                    ${ic('thumbDown')}<span>No</span>
                  </button>
                </div>
              </div>

              <nav class="pg-docs-pager" aria-label="Adjacent handbook pages">
                ${art.prev
                  ? `<button type="button" class="xpg-card pg-docs-pager-card" data-pg-act="docs:select:${art.prev.id}">
                       <span class="pg-small pg-muted">${ic('arrowLeft')} Previous</span>
                       <strong>${esc(art.prev.title)}</strong>
                     </button>`
                  : `<div></div>`}
                ${art.next
                  ? `<button type="button" class="xpg-card pg-docs-pager-card is-next" data-pg-act="docs:select:${art.next.id}">
                       <span class="pg-small pg-muted">Next ${ic('arrowRight')}</span>
                       <strong>${esc(art.next.title)}</strong>
                     </button>`
                  : `<div></div>`}
              </nav>
            </div>
          </article>

          <aside class="pg-docs-rail" aria-label="On this page">
            <div class="pg-docs-rail-head">On this page</div>
            <nav class="pg-docs-anchors">
              ${art.anchors.map(a => `<button type="button"
                class="pg-docs-anchor ${st.activeAnchor === a.id ? 'is-active' : ''}"
                data-pg-act="docs:anchor:${a.id}">
                ${esc(a.label)}
              </button>`).join('')}
            </nav>

            <div class="xpg-card pg-docs-contrib">
              <h4>Contributors</h4>
              <div class="pg-docs-contrib-row">
                <div class="pg-avatar-stack">
                  ${kit.avatar('Mara Quinn', 0, 'is-sm')}
                  ${kit.avatar('Jun Park', 1, 'is-sm')}
                  ${kit.avatar('Avery Chen', 2, 'is-sm')}
                </div>
                <span class="pg-small pg-muted">3 editors</span>
              </div>
              <button type="button" class="xpg-btn pg-btn-sm pg-btn-block" data-pg-act="docs:copy:link">
                ${ic('edit')}<span>Suggest revision</span>
              </button>
            </div>
          </aside>
        </div>`
      };
    },
    actions: {
      toggleGroup(id, _ev, ctx) {
        const st = getDocsState(ctx);
        st.collapsed[id] = !st.collapsed[id];
      },
      select(id, _ev, ctx) {
        const st = getDocsState(ctx);
        st.docId = DOC_ARTICLES[id] ? id : 'delivery';
        st.activeAnchor = 'structure';
        st.copied = false;
        st.vote = null;
      },
      anchor(id, _ev, ctx) {
        getDocsState(ctx).activeAnchor = id;
      },
      copy(_arg, _ev, ctx) {
        const st = getDocsState(ctx);
        st.copied = true;
      },
      vote(val, _ev, ctx) {
        const st = getDocsState(ctx);
        st.vote = st.vote === val ? null : val;
      }
    }
  });

  /* =========================================================================
     3. CLIENTS — Data table / admin CRUD (app, order 20)
     ========================================================================= */
  const CLIENTS_SEED = [
    { id: 'c1', name: 'Alder & Pine Architects', domain: 'alderpine.com', contact: 'Hannah Lind', tier: 'Retainer', lead: 'Mara Quinn', leadTone: 0, status: 'Active', tone: 'ready', mrr: 18500, done: 14, total: 16, updated: 'Oct 14', city: 'Portland', trend: [12, 14, 15, 16, 17, 18.5], notes: 'Q4 signage & monograph production underway; monthly invoice auto-approved.' },
    { id: 'c2', name: 'Solstice Botanicals', domain: 'solstice.co', contact: 'Devon Morales', tier: 'Enterprise', lead: 'Avery Chen', leadTone: 1, status: 'Active', tone: 'ready', mrr: 24300, done: 19, total: 20, updated: 'Oct 14', city: 'San Francisco', trend: [19, 20, 21, 22, 23, 24.3], notes: 'Packaging refresh + retail web store launch scheduled Nov 4.' },
    { id: 'c3', name: 'Kestrel Audio Labs', domain: 'kestrelaudio.io', contact: 'Sora Takahashi', tier: 'Brand Sprint', lead: 'Jun Park', leadTone: 2, status: 'In review', tone: 'review', mrr: 11200, done: 7, total: 10, updated: 'Oct 13', city: 'Seattle', trend: [8, 9, 10, 11.2, 11.2, 11.2], notes: 'Waiting on Round 2 hardware typography sign-off from industrial design.' },
    { id: 'c4', name: 'Cinder & Loom', domain: 'cinderloom.studio', contact: 'Nadia Okafor', tier: 'Retainer', lead: 'Lena Ortiz', leadTone: 3, status: 'Active', tone: 'ready', mrr: 14000, done: 11, total: 12, updated: 'Oct 12', city: 'Brooklyn', trend: [11, 11, 12.5, 13, 14, 14], notes: 'Editorial photography direction and lookbook web templates.' },
    { id: 'c5', name: 'Vesper Transit Co.', domain: 'vespertransit.org', contact: 'Owen Gallagher', tier: 'Enterprise', lead: 'Theo Grant', leadTone: 4, status: 'In review', tone: 'review', mrr: 21500, done: 9, total: 14, updated: 'Oct 11', city: 'Chicago', trend: [16, 18, 19, 20, 21, 21.5], notes: 'Wayfinding icon set and passenger display system accessibility review.' },
    { id: 'c6', name: 'Larkspur Roasters', domain: 'larkspurcoffee.com', contact: 'Tessa Bennett', tier: 'Brand Sprint', lead: 'Priya Shah', leadTone: 0, status: 'Paused', tone: 'draft', mrr: 6800, done: 4, total: 8, updated: 'Oct 8', city: 'Denver', trend: [6.8, 6.8, 6.8, 6.8, 6.8, 6.8], notes: 'Paused pending seasonal bag print run approval in November.' },
    { id: 'c7', name: 'Meridian Press', domain: 'meridianpress.co', contact: 'Julian Vance', tier: 'Retainer', lead: 'Mara Quinn', leadTone: 0, status: 'Active', tone: 'ready', mrr: 12400, done: 10, total: 12, updated: 'Oct 10', city: 'Boston', trend: [10, 10.5, 11, 11.5, 12, 12.4], notes: 'Quarterly journal grid templates and digital reading experience.' },
    { id: 'c8', name: 'Harborline Marine', domain: 'harborlinemarine.com', contact: 'Caleb Frost', tier: 'Brand Sprint', lead: 'Theo Grant', leadTone: 4, status: 'Active', tone: 'ready', mrr: 9700, done: 8, total: 9, updated: 'Oct 7', city: 'Vancouver', trend: [7, 8, 8.5, 9, 9.5, 9.7], notes: 'Fleet livery guidelines and dealer web portal tokens.' },
    { id: 'c9', name: 'Bramble Kitchen', domain: 'bramblekitchen.co', contact: 'Maya Patel', tier: 'Retainer', lead: 'Lena Ortiz', leadTone: 3, status: 'In review', tone: 'review', mrr: 8900, done: 6, total: 10, updated: 'Oct 6', city: 'Austin', trend: [8, 8.2, 8.5, 8.6, 8.9, 8.9], notes: 'Menu typography refresh and ordering flow audit.' },
    { id: 'c10', name: 'Oakhaven Ceramics', domain: 'oakhavenceramics.com', contact: 'Eliot Park', tier: 'Brand Sprint', lead: 'Priya Shah', leadTone: 0, status: 'Paused', tone: 'draft', mrr: 5400, done: 3, total: 6, updated: 'Oct 4', city: 'Minneapolis', trend: [5.4, 5.4, 5.4, 5.4, 5.4, 5.4], notes: 'Catalog shoot rescheduled to winter kiln batch.' },
    { id: 'c11', name: 'Tidewater Health', domain: 'tidewaterhealth.org', contact: 'Dr. Claire Novak', tier: 'Retainer', lead: 'Jun Park', leadTone: 2, status: 'Active', tone: 'ready', mrr: 16200, done: 13, total: 15, updated: 'Oct 3', city: 'Philadelphia', trend: [13, 14, 14.5, 15, 15.8, 16.2], notes: 'Patient portal WCAG AAA contrast overhaul and form primitives.' },
    { id: 'c12', name: 'Northstar Optics', domain: 'northstaroptics.io', contact: 'Samir Haddad', tier: 'Retainer', lead: 'Avery Chen', leadTone: 1, status: 'Active', tone: 'ready', mrr: 15100, done: 12, total: 14, updated: 'Oct 1', city: 'San Diego', trend: [12, 13, 13.8, 14.2, 14.8, 15.1], notes: 'Lens configurator UI and packaging spec documentation.' }
  ];

  function getClientsState(ctx) {
    return (ctx.state.clients ||= {
      rows: CLIENTS_SEED.map(r => ({ ...r })),
      selected: new Set(['c1', 'c2']),
      activeId: 'c1',
      tierFilter: 'All',
      statusFilter: 'All',
      sortKey: 'mrr',
      sortDir: 'desc',
      page: 1,
      pageSize: 6,
      notice: ''
    });
  }

  X.registerPage({
    id: 'clients',
    label: 'Clients',
    icon: 'users',
    order: 20,
    path: '/clients',
    kind: 'app',
    nav: { label: 'Clients', icon: 'users', group: 'Workspace', count: 12 },
    render(theme, ctx) {
      const kit = K();
      const st = getClientsState(ctx);
      const q = String(fv(ctx, 'clientsSearch', '')).trim().toLowerCase();

      const filtered = st.rows.filter(r => {
        if (st.tierFilter !== 'All' && r.tier !== st.tierFilter) return false;
        if (st.statusFilter !== 'All' && r.status !== st.statusFilter) return false;
        if (q && !`${r.name} ${r.lead} ${r.city} ${r.contact} ${r.domain}`.toLowerCase().includes(q)) return false;
        return true;
      });

      const sorted = [...filtered].sort((a, b) => {
        const dir = st.sortDir === 'asc' ? 1 : -1;
        if (st.sortKey === 'mrr') return (a.mrr - b.mrr) * dir;
        if (st.sortKey === 'done') return ((a.done / a.total) - (b.done / b.total)) * dir;
        return String(a[st.sortKey]).localeCompare(String(b[st.sortKey])) * dir;
      });

      const totalPages = Math.max(1, Math.ceil(sorted.length / st.pageSize));
      const curPage = Math.min(st.page, totalPages);
      const startIdx = (curPage - 1) * st.pageSize;
      const pageRows = sorted.slice(startIdx, startIdx + st.pageSize);
      const activeClient = st.rows.find(r => r.id === st.activeId) || pageRows[0] || st.rows[0];

      const visibleAllSelected = pageRows.length > 0 && pageRows.every(r => st.selected.has(r.id));
      const tierCounts = {
        All: st.rows.length,
        Retainer: st.rows.filter(r => r.tier === 'Retainer').length,
        'Brand Sprint': st.rows.filter(r => r.tier === 'Brand Sprint').length,
        Enterprise: st.rows.filter(r => r.tier === 'Enterprise').length
      };

      const sortHead = (key, label, alignRight = false) => {
        const active = st.sortKey === key;
        const sortIcon = active ? (st.sortDir === 'asc' ? 'arrowUp' : 'arrowDown') : 'sort';
        const ariaSort = active ? (st.sortDir === 'asc' ? 'ascending' : 'descending') : 'none';
        return `<th class="${alignRight ? 'is-num' : ''}" aria-sort="${ariaSort}">
          <button type="button" class="pg-table-sort ${active ? 'is-active' : ''}" data-pg-act="clients:sort:${key}">
            <span>${esc(label)}</span>${ic(sortIcon)}
          </button>
        </th>`;
      };

      const selectedRows = st.rows.filter(r => st.selected.has(r.id));
      const selectedMrr = selectedRows.reduce((acc, r) => acc + r.mrr, 0);
      const totalMrr = st.rows.reduce((acc, r) => acc + r.mrr, 0);

      const bottombar = selectedRows.length > 0
        ? kit.bottombar(theme, {
            left: `<span class="pg-table-bulk-count"><strong>${selectedRows.length} selected</strong> <button type="button" class="pg-link pg-small" data-pg-act="clients:clearSel:all">Clear</button></span>`,
            center: `<span class="pg-mono pg-small">${moneyWhole(selectedMrr)}/mo combined retainer</span>`,
            right: `<span class="pg-table-bulk-acts">
              <button type="button" class="xpg-btn pg-btn-sm" data-pg-act="clients:bulkStatus:review">Mark in review</button>
              <button type="button" class="xpg-btn pg-btn-sm" data-pg-act="clients:bulkStatus:active">Set active</button>
              <button type="button" class="xpg-btn xpg-btn-danger pg-btn-sm" data-pg-act="clients:bulkArchive:go">Archive</button>
            </span>`
          })
        : kit.bottombar(theme, {
            left: `<span>${st.rows.length} accounts · <strong class="pg-mono">${moneyWhole(totalMrr)}/mo</strong> total MRR</span>`,
            center: `<span>Sorted by ${esc(st.sortKey)} (${esc(st.sortDir)})</span>`,
            right: `<span>Last synced 2m ago</span>`
          });

      const editBody = `<div class="pg-table-form">
        <label class="pg-table-field">
          <span class="pg-small pg-muted">Account name</span>
          <input class="xpg-input" type="text" value="${esc(fv(ctx, 'clientName_' + activeClient.id, activeClient.name))}" data-pg-key="clientName_${activeClient.id}">
        </label>
        <div class="pg-table-field-row">
          <label class="pg-table-field">
            <span class="pg-small pg-muted">Primary contact</span>
            <input class="xpg-input" type="text" value="${esc(fv(ctx, 'clientContact_' + activeClient.id, activeClient.contact))}" data-pg-key="clientContact_${activeClient.id}">
          </label>
          <label class="pg-table-field">
            <span class="pg-small pg-muted">Monthly retainer</span>
            <input class="xpg-input pg-mono" type="text" value="${esc(fv(ctx, 'clientMrr_' + activeClient.id, moneyWhole(activeClient.mrr)))}" data-pg-key="clientMrr_${activeClient.id}">
          </label>
        </div>
        <div class="pg-table-field-row">
          <label class="pg-table-field">
            <span class="pg-small pg-muted">Lead designer</span>
            <select class="xpg-select" data-pg-key="clientLead_${activeClient.id}">
              ${['Mara Quinn', 'Avery Chen', 'Jun Park', 'Lena Ortiz', 'Theo Grant', 'Priya Shah'].map(n =>
                `<option value="${esc(n)}" ${n === activeClient.lead ? 'selected' : ''}>${esc(n)}</option>`
              ).join('')}
            </select>
          </label>
          <label class="pg-table-field">
            <span class="pg-small pg-muted">Account tier</span>
            <select class="xpg-select" data-pg-key="clientTier_${activeClient.id}">
              ${['Retainer', 'Brand Sprint', 'Enterprise'].map(t =>
                `<option value="${esc(t)}" ${t === activeClient.tier ? 'selected' : ''}>${esc(t)}</option>`
              ).join('')}
            </select>
          </label>
        </div>
        <label class="pg-table-switch-row">
          <span>
            <strong>Auto-send monthly invoice</strong>
            <small class="pg-muted">Bills on the 1st via Stripe ACH</small>
          </span>
          <input class="xpg-switch" type="checkbox" ${fv(ctx, 'clientAutoInv_' + activeClient.id, activeClient.status === 'Active') ? 'checked' : ''} data-pg-key="clientAutoInv_${activeClient.id}">
        </label>
        <label class="pg-table-field">
          <span class="pg-small pg-muted">Studio notes</span>
          <textarea class="xpg-input pg-table-textarea" rows="2" data-pg-key="clientNotes_${activeClient.id}">${esc(fv(ctx, 'clientNotes_' + activeClient.id, activeClient.notes))}</textarea>
        </label>
      </div>`;

      return {
        mainClass: 'pg-table-shell',
        bottombar,
        main: `<div class="pg-table-page">
          <header class="pg-page-head pg-table-head">
            <div>
              <div class="pg-table-title-row">
                <h2>Clients</h2>
                <span class="pg-count is-quiet">${st.rows.length} accounts</span>
              </div>
              <p class="pg-muted pg-small">Studio retainers, brand sprints, and active billing contacts</p>
            </div>
            <div class="pg-head-actions">
              <button type="button" class="xpg-btn" data-pg-act="clients:export:csv">${ic('download')}<span>Export CSV</span></button>
              <button type="button" class="xpg-btn xpg-btn-primary" data-pg-act="clients:new:add">${ic('plus')}<span>New client</span></button>
            </div>
          </header>

          ${st.notice ? `<div class="xpg-alert pg-table-notice" role="status">${ic('checkCircle')}<span>${esc(st.notice)}</span><button type="button" class="xpg-btn xpg-btn-ghost pg-btn-sm pg-spacer-btn" data-pg-act="clients:dismissNotice:ok">Dismiss</button></div>` : ''}

          <div class="xpg-toolbar pg-table-filters">
            <label class="pg-search pg-table-search">
              ${ic('search')}
              <input class="xpg-input" type="search" value="${esc(fv(ctx, 'clientsSearch', ''))}" placeholder="Search client, lead, or city…" aria-label="Search clients" data-pg-key="clientsSearch">
            </label>

            <label class="pg-table-select-wrap">
              <span class="pg-small pg-muted">Status</span>
              <select class="xpg-select pg-table-status-select" aria-label="Filter by status" data-pg-key="clientsStatus">
                ${['All', 'Active', 'In review', 'Paused'].map(s =>
                  `<option value="${esc(s)}" ${st.statusFilter === s ? 'selected' : ''}>${s === 'All' ? 'All statuses' : esc(s)}</option>`
                ).join('')}
              </select>
            </label>

            <div class="pg-table-chips" role="group" aria-label="Filter by engagement tier">
              ${Object.entries(tierCounts).map(([tier, cnt]) => `<button type="button"
                class="pg-table-chip ${st.tierFilter === tier ? 'is-active' : ''}"
                data-pg-act="clients:tier:${esc(tier)}">
                <span>${esc(tier)}</span>
                <span class="pg-mono pg-table-chip-cnt">${cnt}</span>
              </button>`).join('')}
            </div>

            <div class="pg-spacer"></div>

            <button type="button" class="xpg-btn pg-btn-sm" data-pg-act="clients:applyFilters:go">${ic('filter')}<span>Apply</span></button>
          </div>

          <div class="pg-table-layout">
            <div class="pg-table-main pg-scroll" data-keep-scroll="clients-table">
              <div class="xpg-table-wrap">
                <table class="xpg-table pg-table-grid">
                  <thead>
                    <tr>
                      <th class="pg-table-check-col">
                        <input class="xpg-checkbox" type="checkbox" aria-label="Select all visible clients" ${visibleAllSelected ? 'checked' : ''} data-pg-act="clients:toggleAll:visible">
                      </th>
                      ${sortHead('name', 'Client')}
                      ${sortHead('lead', 'Lead')}
                      ${sortHead('status', 'Status')}
                      ${sortHead('mrr', 'Monthly', true)}
                      ${sortHead('done', 'Deliverables')}
                      ${sortHead('updated', 'Updated')}
                    </tr>
                  </thead>
                  <tbody>
                    ${pageRows.length ? pageRows.map(r => {
                      const isChecked = st.selected.has(r.id);
                      const isActive = activeClient && activeClient.id === r.id;
                      const pct = Math.round((r.done / r.total) * 100);
                      return `<tr class="${isActive ? 'is-selected' : ''}" data-pg-act="clients:focus:${r.id}">
                        <td class="pg-table-check-col">
                          <input class="xpg-checkbox" type="checkbox" aria-label="Select ${esc(r.name)}" ${isChecked ? 'checked' : ''} data-pg-act="clients:toggleRow:${r.id}">
                        </td>
                        <td>
                          <div class="pg-table-client-cell">
                            <strong>${esc(r.name)}</strong>
                            <span class="pg-small pg-muted">${esc(r.city)} · ${esc(r.tier)}</span>
                          </div>
                        </td>
                        <td>
                          <div class="pg-table-lead-cell">
                            ${kit.avatar(r.lead, r.leadTone, 'is-sm')}
                            <span>${esc(r.lead)}</span>
                          </div>
                        </td>
                        <td><span class="xpg-badge" data-tone="${r.tone}">${esc(r.status)}</span></td>
                        <td class="is-num pg-mono"><strong>${moneyWhole(r.mrr)}</strong></td>
                        <td>
                          <div class="pg-table-prog">
                            <span class="pg-bar"><i style="--w:${pct}%;--c:var(--pg-c1)"></i></span>
                            <span class="pg-mono pg-small">${r.done}/${r.total}</span>
                          </div>
                        </td>
                        <td class="pg-small pg-muted pg-mono">${esc(r.updated)}</td>
                      </tr>`;
                    }).join('') : `<tr><td colspan="7" class="pg-table-empty pg-muted">No clients match the active filters.</td></tr>`}
                  </tbody>
                </table>
              </div>

              <div class="pg-table-pager">
                <span class="pg-small pg-muted">Showing <strong>${sorted.length ? startIdx + 1 : 0}–${Math.min(startIdx + st.pageSize, sorted.length)}</strong> of <strong>${sorted.length}</strong> accounts</span>
                <div class="pg-table-pager-btns">
                  <button type="button" class="xpg-btn pg-btn-sm" ${curPage <= 1 ? 'disabled' : ''} data-pg-act="clients:page:${curPage - 1}">${ic('chevronLeft')}<span>Prev</span></button>
                  ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p =>
                    `<button type="button" class="xpg-btn pg-btn-sm ${p === curPage ? 'xpg-btn-primary' : ''}" data-pg-act="clients:page:${p}">${p}</button>`
                  ).join('')}
                  <button type="button" class="xpg-btn pg-btn-sm" ${curPage >= totalPages ? 'disabled' : ''} data-pg-act="clients:page:${curPage + 1}"><span>Next</span>${ic('chevronRight')}</button>
                </div>
              </div>
            </div>

            <aside class="pg-table-drawer pg-scroll" data-keep-scroll="clients-drawer" aria-label="Client details">
              <div class="pg-table-drawer-head">
                ${kit.avatar(activeClient.name, activeClient.leadTone, 'is-md')}
                <div class="pg-table-drawer-title">
                  <h3>${esc(activeClient.name)}</h3>
                  <span class="pg-small pg-muted">${esc(activeClient.domain)} · ${esc(activeClient.city)}</span>
                </div>
                <span class="xpg-badge" data-tone="${activeClient.tone}">${esc(activeClient.status)}</span>
              </div>

              <div class="xpg-card xpg-metric-card pg-table-mrr-card">
                <div class="pg-card-head">
                  <span class="pg-small pg-muted">6-month retainer trajectory</span>
                  <span class="pg-mono pg-small"><strong>${moneyWhole(activeClient.mrr)}/mo</strong></span>
                </div>
                ${kit.sparkline ? kit.sparkline(activeClient.trend, 'var(--pg-c1)') : ''}
              </div>

              ${typeof kit.group === 'function' ? kit.group(theme, 'Account profile', editBody) : `<div class="xpg-card">${editBody}</div>`}

              <div class="pg-table-drawer-foot">
                <button type="button" class="xpg-btn xpg-btn-default" data-pg-act="clients:save:${activeClient.id}">${ic('check')}<span>Save changes</span></button>
                <button type="button" class="xpg-btn xpg-btn-ghost" data-pg-act="clients:cycleStatus:${activeClient.id}">Cycle status</button>
              </div>
            </aside>
          </div>
        </div>`
      };
    },
    actions: {
      focus(id, _ev, ctx) {
        getClientsState(ctx).activeId = id;
      },
      toggleRow(id, ev, ctx) {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        const st = getClientsState(ctx);
        if (st.selected.has(id)) st.selected.delete(id);
        else st.selected.add(id);
      },
      toggleAll(_arg, _ev, ctx) {
        const st = getClientsState(ctx);
        const startIdx = (st.page - 1) * st.pageSize;
        const ids = st.rows.slice(startIdx, startIdx + st.pageSize).map(r => r.id);
        const allChecked = ids.every(id => st.selected.has(id));
        for (const id of ids) {
          if (allChecked) st.selected.delete(id);
          else st.selected.add(id);
        }
      },
      clearSel(_arg, _ev, ctx) {
        getClientsState(ctx).selected.clear();
      },
      tier(val, _ev, ctx) {
        const st = getClientsState(ctx);
        st.tierFilter = val;
        st.page = 1;
      },
      status(val, _ev, ctx) {
        const st = getClientsState(ctx);
        st.statusFilter = val;
        st.page = 1;
      },
      applyFilters(_arg, _ev, ctx) {
        const st = getClientsState(ctx);
        const sel = fv(ctx, 'clientsStatus', st.statusFilter);
        if (sel) st.statusFilter = sel;
        st.page = 1;
      },
      sort(key, _ev, ctx) {
        const st = getClientsState(ctx);
        if (st.sortKey === key) st.sortDir = st.sortDir === 'asc' ? 'desc' : 'asc';
        else { st.sortKey = key; st.sortDir = key === 'mrr' ? 'desc' : 'asc'; }
      },
      page(num, _ev, ctx) {
        getClientsState(ctx).page = Math.max(1, Number(num) || 1);
      },
      bulkStatus(target, _ev, ctx) {
        const st = getClientsState(ctx);
        const nextStatus = target === 'review' ? 'In review' : 'Active';
        const nextTone = target === 'review' ? 'review' : 'ready';
        for (const r of st.rows) {
          if (st.selected.has(r.id)) { r.status = nextStatus; r.tone = nextTone; }
        }
        st.notice = `Updated ${st.selected.size} client account(s) to ${nextStatus}.`;
      },
      bulkArchive(_arg, _ev, ctx) {
        const st = getClientsState(ctx);
        const count = st.selected.size;
        for (const r of st.rows) {
          if (st.selected.has(r.id)) { r.status = 'Paused'; r.tone = 'draft'; }
        }
        st.selected.clear();
        st.notice = `Archived ${count} account(s) to Paused status.`;
      },
      cycleStatus(id, _ev, ctx) {
        const st = getClientsState(ctx);
        const r = st.rows.find(x => x.id === id);
        if (!r) return;
        const seq = [['Active', 'ready'], ['In review', 'review'], ['Paused', 'draft']];
        const idx = seq.findIndex(s => s[0] === r.status);
        const next = seq[(idx + 1) % seq.length];
        r.status = next[0];
        r.tone = next[1];
      },
      save(id, _ev, ctx) {
        const st = getClientsState(ctx);
        const r = st.rows.find(x => x.id === id);
        if (!r) return;
        const newName = String(fv(ctx, 'clientName_' + id, r.name)).trim();
        if (newName) r.name = newName;
        r.updated = 'Just now';
        st.notice = `Saved changes for ${r.name}.`;
      },
      new(_arg, _ev, ctx) {
        const st = getClientsState(ctx);
        const id = 'c' + (st.rows.length + 1);
        const entry = {
          id, name: 'Studio Prospect ' + (st.rows.length + 1), domain: 'prospect.studio',
          contact: 'Jordan Reyes', tier: 'Brand Sprint', lead: 'Avery Chen', leadTone: 1,
          status: 'In review', tone: 'review', mrr: 10500, done: 1, total: 8, updated: 'Just now',
          city: 'Los Angeles', trend: [8, 9, 9.5, 10, 10.2, 10.5], notes: 'New onboarding brief queued.'
        };
        st.rows.unshift(entry);
        st.activeId = id;
        st.page = 1;
        st.notice = `Added ${entry.name} to the client roster.`;
      },
      export(_arg, _ev, ctx) {
        getClientsState(ctx).notice = 'Prepared northwind-clients-2026-10.csv (12 rows).';
      },
      dismissNotice(_arg, _ev, ctx) {
        getClientsState(ctx).notice = '';
      }
    }
  });

  /* =========================================================================
     4. PROJECTS — Kanban board (app, order 30)
     ========================================================================= */
  const KANBAN_COLS = [
    { id: 'backlog', title: 'Backlog', limit: null },
    { id: 'progress', title: 'In progress', limit: 5 },
    { id: 'review', title: 'Review', limit: 4 },
    { id: 'done', title: 'Done', limit: null }
  ];

  const KANBAN_SEED = [
    { id: 'NW-211', col: 'backlog', title: 'Responsive print specimen grid for Alder & Pine', tags: ['Identity', 'Print'], assignees: [['Mara Quinn', 0]], due: 'Oct 29', progress: 0, subtasks: '0/5', priority: 'Normal', tone: 'draft', comments: 2 },
    { id: 'NW-214', col: 'backlog', title: 'Motion easing curve guide for web transitions', tags: ['Motion', 'Tokens'], assignees: [['Theo Grant', 4], ['Avery Chen', 1]], due: 'Nov 2', progress: 15, subtasks: '1/6', priority: 'Normal', tone: 'draft', comments: 4 },
    { id: 'NW-216', col: 'backlog', title: 'Audit empty states across client portal views', tags: ['Web App', 'Copy'], assignees: [['Priya Shah', 3]], due: 'Nov 5', progress: 0, subtasks: '0/4', priority: 'Low', tone: 'draft', comments: 1 },
    { id: 'NW-219', col: 'backlog', title: 'Localized currency formatting for EU invoices', tags: ['Web App'], assignees: [['Jun Park', 2]], due: 'Nov 8', progress: 0, subtasks: '0/3', priority: 'Normal', tone: 'draft', comments: 0 },

    { id: 'NW-218', col: 'progress', title: 'Refractive glass token pass for Northwind web shell', tags: ['Tokens', 'Web App'], assignees: [['Avery Chen', 1], ['Mara Quinn', 0]], due: 'Oct 18', progress: 72, subtasks: '5/7', priority: 'Priority', tone: 'review', comments: 9 },
    { id: 'NW-220', col: 'progress', title: 'Solstice Fall campaign landing typography', tags: ['Identity', 'Copy'], assignees: [['Lena Ortiz', 3]], due: 'Oct 19', progress: 50, subtasks: '3/6', priority: 'Priority', tone: 'review', comments: 5 },
    { id: 'NW-222', col: 'progress', title: 'Keyboard focus rings & WCAG AA dark-mode sweep', tags: ['Tokens', 'A11y'], assignees: [['Jun Park', 2], ['Priya Shah', 0]], due: 'Oct 21', progress: 60, subtasks: '6/10', priority: 'Normal', tone: 'draft', comments: 6 },
    { id: 'NW-224', col: 'progress', title: 'Client onboarding checkout & seat calculator', tags: ['Web App', 'Copy'], assignees: [['Theo Grant', 4]], due: 'Oct 22', progress: 40, subtasks: '2/5', priority: 'Normal', tone: 'draft', comments: 3 },

    { id: 'NW-205', col: 'review', title: 'Kestrel Audio monogram optical kerning', tags: ['Identity'], assignees: [['Mara Quinn', 0]], due: 'Oct 15', progress: 90, subtasks: '9/10', priority: 'In review', tone: 'review', comments: 7 },
    { id: 'NW-208', col: 'review', title: 'Handbook code block syntax token palette', tags: ['Tokens', 'Web App'], assignees: [['Jun Park', 2]], due: 'Oct 16', progress: 100, subtasks: '4/4', priority: 'In review', tone: 'review', comments: 4 },
    { id: 'NW-210', col: 'review', title: 'Vesper Transit icon set (48 glyphs @ 24px)', tags: ['Identity', 'A11y'], assignees: [['Lena Ortiz', 3], ['Theo Grant', 4]], due: 'Oct 17', progress: 85, subtasks: '11/13', priority: 'In review', tone: 'review', comments: 11 },

    { id: 'NW-198', col: 'done', title: 'Six-theme dark mode surface luminance table', tags: ['Tokens', 'A11y'], assignees: [['Avery Chen', 1]], due: 'Oct 10', progress: 100, subtasks: '8/8', priority: 'Shipped', tone: 'ready', comments: 8 },
    { id: 'NW-201', col: 'done', title: 'Client retainer CSV exporter & audit log', tags: ['Web App'], assignees: [['Jun Park', 2]], due: 'Oct 11', progress: 100, subtasks: '5/5', priority: 'Shipped', tone: 'ready', comments: 3 },
    { id: 'NW-203', col: 'done', title: 'Solstice editorial photo crop guidelines', tags: ['Identity', 'Print'], assignees: [['Mara Quinn', 0], ['Lena Ortiz', 3]], due: 'Oct 12', progress: 100, subtasks: '6/6', priority: 'Shipped', tone: 'ready', comments: 5 }
  ];

  function getProjectsState(ctx) {
    return (ctx.state.projects ||= {
      cards: KANBAN_SEED.map(c => ({ ...c, tags: [...c.tags], assignees: [...c.assignees] })),
      selectedId: 'NW-218',
      tagFilter: 'All',
      viewTab: 0,
      addingCol: null,
      seq: 225
    });
  }

  X.registerPage({
    id: 'projects',
    label: 'Projects',
    icon: 'kanban',
    order: 30,
    path: '/projects/q4-sprint',
    kind: 'app',
    nav: { label: 'Projects', icon: 'kanban', group: 'Workspace', count: 14 },
    render(theme, ctx) {
      const kit = K();
      const st = getProjectsState(ctx);
      const q = String(fv(ctx, 'kanbanSearch', '')).trim().toLowerCase();

      const visibleCards = st.cards.filter(c => {
        if (st.tagFilter !== 'All' && !c.tags.includes(st.tagFilter)) return false;
        if (q && !`${c.id} ${c.title} ${c.tags.join(' ')}`.toLowerCase().includes(q)) return false;
        return true;
      });

      const selectedCard = st.cards.find(c => c.id === st.selectedId) || st.cards[0];
      const doneCount = st.cards.filter(c => c.col === 'done').length;
      const velocityPct = Math.round(((doneCount + st.cards.filter(c => c.col === 'review').length * 0.6) / st.cards.length) * 100);
      const selColIdx = KANBAN_COLS.findIndex(col => col.id === selectedCard.col);

      const bottombar = kit.bottombar(theme, {
        left: `<span>Selected: <strong class="pg-mono">${esc(selectedCard.id)}</strong> · ${esc(selectedCard.title)}</span>`,
        center: `<span class="pg-kanban-move-group">
          <button type="button" class="xpg-btn pg-btn-sm" ${selColIdx <= 0 ? 'disabled' : ''} data-pg-act="projects:move:prev">${ic('arrowLeft')}<span>Move left</span></button>
          <button type="button" class="xpg-btn pg-btn-sm" ${selColIdx >= KANBAN_COLS.length - 1 ? 'disabled' : ''} data-pg-act="projects:move:next"><span>Move right</span>${ic('arrowRight')}</button>
        </span>`,
        right: `<span class="pg-mono pg-small">${doneCount}/${st.cards.length} shipped · ${velocityPct}% sprint</span>`
      });

      return {
        mainClass: 'pg-kanban-shell',
        bottombar,
        main: `<div class="pg-kanban-page">
          <header class="pg-page-head pg-kanban-head">
            <div>
              <h2>Q4 Studio Sprint</h2>
              <p class="pg-muted pg-small">Northwind Brand Systems · Cycle 14 (Oct 12 – Nov 6)</p>
            </div>
            <div class="pg-head-actions">
              <div class="pg-avatar-stack" aria-label="Sprint team">
                ${kit.avatar('Avery Chen', 1, 'is-sm')}
                ${kit.avatar('Mara Quinn', 0, 'is-sm')}
                ${kit.avatar('Jun Park', 2, 'is-sm')}
                ${kit.avatar('Lena Ortiz', 3, 'is-sm')}
                ${kit.avatar('Theo Grant', 4, 'is-sm')}
              </div>
              ${kit.tabs(['Board', 'My cards', 'Urgent'], st.viewTab, 'projects:tab')}
              <button type="button" class="xpg-btn xpg-btn-primary" data-pg-act="projects:startAdd:progress">${ic('plus')}<span>Add card</span></button>
            </div>
          </header>

          <div class="xpg-toolbar pg-kanban-toolbar">
            <label class="pg-search pg-kanban-search">
              ${ic('search')}
              <input class="xpg-input" type="search" value="${esc(fv(ctx, 'kanbanSearch', ''))}" placeholder="Filter cards or IDs…" aria-label="Filter sprint cards" data-pg-key="kanbanSearch">
            </label>

            <div class="pg-kanban-tag-filters" role="group" aria-label="Filter by discipline">
              ${['All', 'Tokens', 'Web App', 'Identity', 'Copy', 'A11y'].map(tag => `<button type="button"
                class="pg-kanban-filter-pill ${st.tagFilter === tag ? 'is-active' : ''}"
                data-pg-act="projects:tag:${esc(tag)}">${esc(tag)}</button>`).join('')}
            </div>

            <div class="pg-spacer"></div>

            <div class="pg-kanban-velocity">
              <span class="pg-small pg-muted">Sprint progress</span>
              <div class="xpg-progress pg-kanban-vel-bar"><div class="xpg-progress-fill" style="--progress:${velocityPct}%"></div></div>
              <span class="pg-mono pg-small"><strong>${velocityPct}%</strong></span>
            </div>
          </div>

          <div class="pg-kanban-board pg-scroll" data-keep-scroll="kanban-board">
            ${KANBAN_COLS.map(col => {
              const colCards = visibleCards.filter(c => {
                if (c.col !== col.id) return false;
                if (st.viewTab === 1 && !c.assignees.some(a => a[0] === 'Avery Chen')) return false;
                if (st.viewTab === 2 && c.tone !== 'review') return false;
                return true;
              });
              const isAdding = st.addingCol === col.id;
              return `<section class="pg-kanban-col" aria-label="${esc(col.title)}">
                <header class="pg-kanban-col-head">
                  <div class="pg-kanban-col-title">
                    <h3>${esc(col.title)}</h3>
                    <span class="pg-count ${col.id === 'progress' ? '' : 'is-quiet'}">${colCards.length}${col.limit ? '/' + col.limit : ''}</span>
                  </div>
                  <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm" data-pg-act="projects:startAdd:${col.id}" aria-label="Add card to ${esc(col.title)}">${ic('plus')}</button>
                </header>

                <div class="pg-kanban-list" data-keep-scroll="kanban-col-${col.id}">
                  ${colCards.map(c => {
                    const isSelected = c.id === st.selectedId;
                    return `<article class="xpg-card pg-kanban-card ${isSelected ? 'is-selected' : ''}" data-pg-act="projects:select:${c.id}" tabindex="0">
                      <div class="pg-kanban-card-top">
                        <span class="pg-mono pg-small pg-muted">${esc(c.id)}</span>
                        <span class="xpg-badge" data-tone="${c.tone}">${esc(c.priority)}</span>
                      </div>
                      <h4 class="pg-kanban-card-title">${esc(c.title)}</h4>
                      <div class="pg-kanban-tags">
                        ${c.tags.map(t => `<span class="pg-kanban-tag">${esc(t)}</span>`).join('')}
                      </div>
                      ${c.progress > 0 ? `<div class="pg-kanban-card-prog">
                        <div class="xpg-progress pg-kanban-mini-prog"><div class="xpg-progress-fill" style="--progress:${c.progress}%"></div></div>
                        <span class="pg-mono pg-small pg-muted">${esc(c.subtasks)}</span>
                      </div>` : ''}
                      <footer class="pg-kanban-card-foot">
                        <div class="pg-avatar-stack">
                          ${c.assignees.map(([name, tone]) => kit.avatar(name, tone, 'is-sm')).join('')}
                        </div>
                        <div class="pg-kanban-meta pg-small pg-muted">
                          <span class="pg-kanban-due">${ic('calendar')}<span>${esc(c.due)}</span></span>
                          ${c.comments ? `<span class="pg-kanban-due">${ic('chat')}<span>${c.comments}</span></span>` : ''}
                        </div>
                      </footer>
                    </article>`;
                  }).join('')}

                  ${isAdding ? `<div class="xpg-card pg-kanban-composer">
                    <input class="xpg-input" type="text" value="${esc(fv(ctx, 'kanbanNewTitle', ''))}" placeholder="Card title…" data-pg-key="kanbanNewTitle">
                    <div class="pg-kanban-composer-acts">
                      <button type="button" class="xpg-btn xpg-btn-primary pg-btn-sm" data-pg-act="projects:commitAdd:${col.id}">Create</button>
                      <button type="button" class="xpg-btn xpg-btn-ghost pg-btn-sm" data-pg-act="projects:cancelAdd:no">Cancel</button>
                    </div>
                  </div>` : ''}
                </div>

                <button type="button" class="xpg-btn xpg-btn-ghost pg-kanban-add" data-pg-act="projects:startAdd:${col.id}">
                  ${ic('plus')}<span>Add card</span>
                </button>
              </section>`;
            }).join('')}
          </div>
        </div>`
      };
    },
    actions: {
      select(id, _ev, ctx) {
        getProjectsState(ctx).selectedId = id;
      },
      tab(idx, _ev, ctx) {
        getProjectsState(ctx).viewTab = Number(idx) || 0;
      },
      tag(val, _ev, ctx) {
        getProjectsState(ctx).tagFilter = val;
      },
      move(dir, _ev, ctx) {
        const st = getProjectsState(ctx);
        const card = st.cards.find(c => c.id === st.selectedId);
        if (!card) return;
        const idx = KANBAN_COLS.findIndex(c => c.id === card.col);
        const nextIdx = dir === 'prev' ? idx - 1 : idx + 1;
        if (nextIdx < 0 || nextIdx >= KANBAN_COLS.length) return;
        card.col = KANBAN_COLS[nextIdx].id;
        if (card.col === 'done') { card.progress = 100; card.priority = 'Shipped'; card.tone = 'ready'; }
        else if (card.col === 'review') { card.priority = 'In review'; card.tone = 'review'; }
      },
      startAdd(colId, _ev, ctx) {
        getProjectsState(ctx).addingCol = colId;
      },
      cancelAdd(_arg, _ev, ctx) {
        getProjectsState(ctx).addingCol = null;
      },
      commitAdd(colId, _ev, ctx) {
        const st = getProjectsState(ctx);
        const raw = String(fv(ctx, 'kanbanNewTitle', '')).trim();
        const title = raw || 'New studio deliverable task';
        const id = 'NW-' + st.seq++;
        st.cards.push({
          id, col: colId, title, tags: ['Web App'],
          assignees: [['Avery Chen', 1]], due: 'Oct 30',
          progress: colId === 'done' ? 100 : 20, subtasks: '1/4',
          priority: colId === 'done' ? 'Shipped' : 'Normal',
          tone: colId === 'done' ? 'ready' : 'draft', comments: 0
        });
        st.selectedId = id;
        st.addingCol = null;
        if (ctx.form) ctx.form.kanbanNewTitle = '';
      }
    }
  });

  /* =========================================================================
     5. CHECKOUT — Upgrade to Studio plan (standalone, order 90)
     ========================================================================= */
  const PLANS = {
    studio: { id: 'studio', name: 'Studio', priceMonthly: 24, priceAnnual: 19, desc: '10 TB asset library, custom domains & branding, SAML SSO, audit logs, and priority support.' },
    team: { id: 'team', name: 'Team', priceMonthly: 12, priceAnnual: 10, desc: 'Unlimited projects, 1 TB asset library, client portals & approvals, team chat and handbook.' }
  };

  function getCheckoutState(ctx) {
    return (ctx.state.checkout ||= {
      step: 3,
      cadence: 1, // 0 monthly, 1 annual
      planId: 'studio',
      seats: 10,
      payMethod: 'card',
      couponApplied: 'NORTHWIND10',
      couponError: '',
      paid: false
    });
  }

  X.registerPage({
    id: 'checkout',
    label: 'Checkout',
    icon: 'card',
    order: 90,
    path: '/billing/upgrade',
    kind: 'standalone',
    render(theme, ctx) {
      const kit = K();
      const st = getCheckoutState(ctx);
      const plan = PLANS[st.planId] || PLANS.studio;
      const isAnnual = st.cadence === 1;
      const seatRate = isAnnual ? plan.priceAnnual : plan.priceMonthly;
      const months = isAnnual ? 12 : 1;
      const baseSubtotal = st.seats * plan.priceMonthly * months;
      const annualDiscount = isAnnual ? st.seats * (plan.priceMonthly - plan.priceAnnual) * 12 : 0;
      const afterAnnual = baseSubtotal - annualDiscount;
      const promoDiscount = st.couponApplied ? +(afterAnnual * 0.1).toFixed(2) : 0;
      const taxable = afterAnnual - promoDiscount;
      const tax = +(taxable * 0.08625).toFixed(2);
      const total = +(taxable + tax).toFixed(2);

      const topBar = typeof kit.appbar === 'function'
        ? kit.appbar(theme, ctx, {
            minimal: true,
            home: 'dashboard',
            meta: '<span class="pg-small">Billing · Quinn Studio</span>',
            end: `<button type="button" class="xpg-btn xpg-btn-ghost pg-btn-sm" data-pg-goto="dashboard">${ic('chevronLeft')}<span>Return to workspace</span></button>`
          })
        : `<header class="pg-checkout-topbar">
             <span class="pg-checkout-brand">${kit.appIcon ? kit.appIcon('zap', 0, 'is-sm') : ''}<strong>Northwind Billing</strong></span>
             <span class="pg-small pg-muted">Signed in as avery@northwind.studio</span>
           </header>`;

      const steps = [
        { n: 1, label: 'Plan' },
        { n: 2, label: 'Details' },
        { n: 3, label: 'Payment' }
      ];

      const planGroupBody = `<div class="pg-checkout-plan-box">
        <div class="pg-checkout-plan-top">
          ${kit.tabs(['Monthly', 'Annual (save 20%)'], st.cadence, 'checkout:cadence')}
          <div class="pg-checkout-seats">
            <span class="pg-small pg-muted">Team seats</span>
            <div class="pg-checkout-stepper-ctl">
              <button type="button" class="xpg-btn xpg-btn-icon pg-btn-sm" data-pg-act="checkout:seats:dec" aria-label="Remove seat" ${st.seats <= 1 ? 'disabled' : ''}>${ic('minus')}</button>
              <span class="pg-mono pg-checkout-seat-val">${st.seats}</span>
              <button type="button" class="xpg-btn xpg-btn-icon pg-btn-sm" data-pg-act="checkout:seats:inc" aria-label="Add seat">${ic('plus')}</button>
            </div>
          </div>
        </div>

        <div class="pg-checkout-plans">
          ${Object.values(PLANS).map(p => {
            const active = p.id === st.planId;
            const rate = isAnnual ? p.priceAnnual : p.priceMonthly;
            return `<div class="pg-checkout-plan-opt ${active ? 'is-selected' : ''}" data-pg-act="checkout:plan:${p.id}" role="radio" aria-checked="${active}" tabindex="0">
              <input class="xpg-radio" type="radio" name="pg-co-plan-${ctx.uid}" ${active ? 'checked' : ''} data-pg-act="checkout:plan:${p.id}" aria-label="${esc(p.name)} plan">
              <span class="pg-checkout-plan-info">
                <span class="pg-checkout-plan-head">
                  <strong>${esc(p.name)}</strong>
                  ${p.id === 'studio' ? '<span class="xpg-badge" data-tone="ready">Recommended</span>' : ''}
                </span>
                <span class="pg-small pg-muted">${esc(p.desc)}</span>
              </span>
              <span class="pg-checkout-plan-price">
                <strong class="pg-mono">$${rate}</strong>
                <span class="pg-small pg-muted">/seat/mo</span>
              </span>
            </div>`;
          }).join('')}
        </div>
      </div>`;

      const paymentGroupBody = `<div class="pg-checkout-pay-form">
        <div class="pg-checkout-pay-methods" role="radiogroup" aria-label="Payment method">
          <div class="pg-checkout-method ${st.payMethod === 'card' ? 'is-selected' : ''}" data-pg-act="checkout:method:card" role="radio" aria-checked="${st.payMethod === 'card'}" tabindex="0">
            <input class="xpg-radio" type="radio" name="pg-co-pay-${ctx.uid}" ${st.payMethod === 'card' ? 'checked' : ''} data-pg-act="checkout:method:card" aria-label="Credit or debit card">
            ${ic('card')}
            <span>Credit or debit card</span>
          </div>
          <div class="pg-checkout-method ${st.payMethod === 'ach' ? 'is-selected' : ''}" data-pg-act="checkout:method:ach" role="radio" aria-checked="${st.payMethod === 'ach'}" tabindex="0">
            <input class="xpg-radio" type="radio" name="pg-co-pay-${ctx.uid}" ${st.payMethod === 'ach' ? 'checked' : ''} data-pg-act="checkout:method:ach" aria-label="US Bank ACH">
            ${ic('globe')}
            <span>US Bank ACH (0% fee)</span>
          </div>
        </div>

        <div class="pg-checkout-fields">
          <label class="pg-checkout-field pg-checkout-span2">
            <span class="pg-small pg-muted">Cardholder name</span>
            <input class="xpg-input" type="text" value="${esc(fv(ctx, 'coName', 'Avery Chen'))}" data-pg-key="coName">
          </label>

          <label class="pg-checkout-field pg-checkout-span2">
            <span class="pg-small pg-muted">Card number</span>
            <input class="xpg-input pg-mono" type="text" value="${esc(fv(ctx, 'coCard', '4242  4242  4242  4242'))}" data-pg-key="coCard">
          </label>

          <label class="pg-checkout-field">
            <span class="pg-small pg-muted">Expiration</span>
            <input class="xpg-input pg-mono" type="text" value="${esc(fv(ctx, 'coExp', '09 / 28'))}" data-pg-key="coExp">
          </label>

          <label class="pg-checkout-field">
            <span class="pg-small pg-muted">Security code (CVC)</span>
            <input class="xpg-input pg-mono" type="text" value="${esc(fv(ctx, 'coCvc', '418'))}" data-pg-key="coCvc">
          </label>
        </div>

        <div class="pg-checkout-addr-head">
          <h4>Billing address</h4>
          <label class="xpg-check-label pg-small">
            <input class="xpg-checkbox" type="checkbox" ${fv(ctx, 'coSameTax', true) ? 'checked' : ''} data-pg-key="coSameTax">
            <span>Include workspace VAT / EIN on invoice</span>
          </label>
        </div>

        <div class="pg-checkout-fields">
          <label class="pg-checkout-field pg-checkout-span2">
            <span class="pg-small pg-muted">Company or studio name</span>
            <input class="xpg-input" type="text" value="${esc(fv(ctx, 'coOrg', 'Northwind Creative LLC'))}" data-pg-key="coOrg">
          </label>
          <label class="pg-checkout-field pg-checkout-span2">
            <span class="pg-small pg-muted">Street address</span>
            <input class="xpg-input" type="text" value="${esc(fv(ctx, 'coAddr', '410 Townsend St, Suite 320'))}" data-pg-key="coAddr">
          </label>
          <label class="pg-checkout-field">
            <span class="pg-small pg-muted">City &amp; postal code</span>
            <input class="xpg-input" type="text" value="${esc(fv(ctx, 'coCity', 'San Francisco, 94107'))}" data-pg-key="coCity">
          </label>
          <label class="pg-checkout-field">
            <span class="pg-small pg-muted">Country / region</span>
            <select class="xpg-select" data-pg-key="coCountry">
              <option value="US" selected>United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="DE">Germany</option>
            </select>
          </label>
        </div>
      </div>`;

      return `<div class="pg-checkout">
        ${topBar}
        <div class="pg-checkout-scroll pg-scroll" data-keep-scroll="checkout-scroll">
          <div class="pg-checkout-shell">
            <header class="pg-checkout-head">
              <div>
                <h1 class="pg-checkout-title">Upgrade to Northwind ${esc(plan.name)}</h1>
                <p class="pg-muted">Unlock versioned client portals, unlimited brand kits, and priority render queues.</p>
              </div>
              <ol class="pg-checkout-stepper" aria-label="Checkout progress">
                ${steps.map(s => {
                  const done = s.n < st.step;
                  const current = s.n === st.step;
                  return `<li class="pg-checkout-step ${done ? 'is-done' : ''} ${current ? 'is-current' : ''}">
                    <button type="button" class="pg-checkout-step-btn" data-pg-act="checkout:step:${s.n}" ${current ? 'aria-current="step"' : ''}>
                      <span class="pg-checkout-step-num">${done ? ic('check') : s.n}</span>
                      <span>${esc(s.label)}</span>
                    </button>
                  </li>`;
                }).join('')}
              </ol>
            </header>

            ${st.paid ? `<div class="xpg-alert pg-checkout-paid" role="status">
              ${ic('checkCircle')}
              <span><strong>Upgrade complete!</strong> Northwind ${esc(plan.name)} (${st.seats} seats) is now active. Receipt #NW-88412 emailed to avery@northwind.studio.</span>
            </div>` : ''}

            <div class="pg-checkout-grid">
              <div class="pg-checkout-left">
                ${typeof kit.group === 'function' ? kit.group(theme, '1. Plan & team seats', planGroupBody) : `<div class="xpg-card">${planGroupBody}</div>`}
                ${typeof kit.group === 'function' ? kit.group(theme, '2. Payment & billing address', paymentGroupBody) : `<div class="xpg-card">${paymentGroupBody}</div>`}
              </div>

              <aside class="xpg-card pg-checkout-summary" aria-label="Order summary">
                <div class="pg-checkout-sum-head">
                  ${kit.appIcon('zap', 0, 'is-md')}
                  <div>
                    <h3>Northwind ${esc(plan.name)}</h3>
                    <span class="pg-small pg-muted">${st.seats} seats · ${isAnnual ? 'Billed annually' : 'Billed monthly'}</span>
                  </div>
                  ${isAnnual ? '<span class="xpg-badge" data-tone="ready">20% off</span>' : '<span class="xpg-badge" data-tone="draft">Monthly</span>'}
                </div>

                <dl class="pg-checkout-lines">
                  <div class="pg-checkout-line">
                    <dt>${esc(plan.name)} (${st.seats} × $${plan.priceMonthly}/${isAnnual ? 'mo × 12' : 'mo'})</dt>
                    <dd class="pg-mono">${money(baseSubtotal)}</dd>
                  </div>
                  ${annualDiscount > 0 ? `<div class="pg-checkout-line is-discount">
                    <dt>Annual billing savings</dt>
                    <dd class="pg-mono">-${money(annualDiscount)}</dd>
                  </div>` : ''}
                  ${st.couponApplied ? `<div class="pg-checkout-line is-discount">
                    <dt>Promo <span class="pg-mono">${esc(st.couponApplied)}</span> (10%)</dt>
                    <dd class="pg-mono">-${money(promoDiscount)}</dd>
                  </div>` : ''}
                  <div class="pg-checkout-line">
                    <dt>Estimated tax (CA 8.625%)</dt>
                    <dd class="pg-mono">${money(tax)}</dd>
                  </div>
                </dl>

                <div class="pg-checkout-coupon">
                  <input class="xpg-input pg-mono" type="text" value="${esc(fv(ctx, 'coCoupon', st.couponApplied || 'NORTHWIND10'))}" placeholder="Coupon code" aria-label="Coupon code" data-pg-key="coCoupon">
                  <button type="button" class="xpg-btn" data-pg-act="checkout:applyCoupon:go">Apply</button>
                </div>
                ${st.couponError ? `<span class="pg-small pg-checkout-coupon-err">${esc(st.couponError)}</span>` : ''}

                <div class="pg-checkout-total-row">
                  <div>
                    <strong>Total due today</strong>
                    <div class="pg-small pg-muted">Effective rate ${money(seatRate * (st.couponApplied ? 0.9 : 1))}/seat/mo</div>
                  </div>
                  <div class="pg-checkout-total pg-mono">${money(total)}</div>
                </div>

                <button type="button" class="xpg-btn xpg-btn-primary pg-btn-block pg-btn-lg" data-pg-act="checkout:pay:go">
                  ${ic('lock')}
                  <span>Pay ${money(total)} &amp; upgrade</span>
                </button>

                <div class="pg-checkout-trust">
                  <div class="pg-checkout-trust-row">
                    ${ic('shieldCheck')}
                    <span>256-bit TLS encrypted checkout · PCI-DSS Level 1</span>
                  </div>
                  <p class="pg-small pg-muted">Prorated seat changes apply automatically. Cancel or downgrade anytime before Oct 14, 2027.</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>`;
    },
    actions: {
      step(n, _ev, ctx) {
        getCheckoutState(ctx).step = Number(n) || 3;
      },
      cadence(idx, _ev, ctx) {
        getCheckoutState(ctx).cadence = Number(idx) || 0;
      },
      plan(id, _ev, ctx) {
        if (PLANS[id]) getCheckoutState(ctx).planId = id;
      },
      seats(dir, _ev, ctx) {
        const st = getCheckoutState(ctx);
        st.seats = Math.max(1, Math.min(50, st.seats + (dir === 'inc' ? 1 : -1)));
      },
      method(m, _ev, ctx) {
        getCheckoutState(ctx).payMethod = m;
      },
      applyCoupon(_arg, _ev, ctx) {
        const st = getCheckoutState(ctx);
        const code = String(fv(ctx, 'coCoupon', '')).trim().toUpperCase();
        if (!code) {
          st.couponApplied = '';
          st.couponError = '';
        } else {
          st.couponApplied = code;
          st.couponError = '';
        }
      },
      pay(_arg, _ev, ctx) {
        getCheckoutState(ctx).paid = true;
      }
    }
  });

  /* =========================================================================
     6. CHAT — Team messaging (app, order 50)
     ========================================================================= */
  const CHAT_CHANNELS = [
    { id: 'design-systems', name: 'design-systems', topic: 'Token architecture, elevation scales & web primitives', unread: 0, members: 6 },
    { id: 'client-reviews', name: 'client-reviews', topic: 'Solstice Fall & Alder + Pine milestone sign-offs', unread: 3, members: 8 },
    { id: 'brand-launches', name: 'brand-launches', topic: 'Press kits, lookbooks & launch week checklists', unread: 1, members: 5 },
    { id: 'engineering', name: 'engineering', topic: 'Zero-build runtime, CSS layers & WCAG test suite', unread: 0, members: 4 },
    { id: 'studio-general', name: 'studio-general', topic: 'Weekly standups, travel & Friday critiques', unread: 0, members: 14 }
  ];

  const CHAT_DMS = [
    { id: 'dm-mara', name: 'Mara Quinn', role: 'Design Lead', tone: 0, unread: 0 },
    { id: 'dm-jun', name: 'Jun Park', role: 'Systems Eng', tone: 2, unread: 1 },
    { id: 'dm-lena', name: 'Lena Ortiz', role: 'Art Director', tone: 3, unread: 0 },
    { id: 'dm-theo', name: 'Theo Grant', role: 'Brand Designer', tone: 4, unread: 0 },
    { id: 'dm-priya', name: 'Priya Shah', role: 'Producer', tone: 1, unread: 0 }
  ];

  const CHAT_SEED = {
    'design-systems': [
      {
        id: 'msg1', author: 'Mara Quinn', role: 'Design Lead', tone: 0, time: '9:42 AM',
        text: 'Morning team — I just wrapped the dark-mode contrast audit across Iris, Glacier Hall, and Hillside. Moving the glass highlights strictly to headers and floating toolbars made body tables way crisper.',
        reactions: [{ key: 'ok', label: '✓', count: 4, mine: true }, { key: 'star', label: '★', count: 3, mine: false }],
        replies: { count: 5, last: '4m ago', people: [['Jun Park', 2], ['Priya Shah', 1], ['Avery Chen', 1]], preview: 'Jun Park: Confirmed AA+ (7.4:1) on Relay dark badges too.' }
      },
      {
        id: 'msg2', author: 'Mara Quinn', role: 'Design Lead', tone: 0, time: '9:43 AM', cont: true,
        text: 'Dropped the frozen Figma library and token export below for the Handbook release:',
        attachment: { name: 'northwind-tokens-v2.4.fig', meta: '14.8 MB · Figma library · Verified', img: 'assets/facet.jpg', badge: 'Verified' },
        reactions: [{ key: 'up', label: '↑', count: 2, mine: false }]
      },
      {
        id: 'msg3', author: 'Jun Park', role: 'Systems Eng', tone: 2, time: '9:51 AM',
        text: 'Pulled the JSON export into the zero-build preview studio. Glacier Prism pill inputs and Hillside segmented progress bars both look dialed in on light and dark.',
        reactions: [{ key: 'ok', label: '✓', count: 2, mine: false }]
      },
      {
        id: 'msg4', author: 'Avery Chen', role: 'Creative Director', tone: 1, time: '9:56 AM',
        text: 'Awesome work both of you. @lena once the Solstice hero plate is cropped, drop it in the Handbook delivery guide and we are good to lock v2.4 before lunch.',
        reactions: []
      }
    ],
    'client-reviews': [
      {
        id: 'cr1', author: 'Priya Shah', role: 'Producer', tone: 1, time: '9:15 AM',
        text: 'Devon from Solstice Botanicals approved Round 2 packaging layouts! Only remaining note is swapping the checkout tax caption to tabular numerals.',
        reactions: [{ key: 'star', label: '★', count: 5, mine: true }],
        replies: { count: 3, last: '18m ago', people: [['Mara Quinn', 0], ['Theo Grant', 4]], preview: 'Theo Grant: Already pushed the mono update to checkout.' }
      },
      {
        id: 'cr2', author: 'Theo Grant', role: 'Brand Designer', tone: 4, time: '9:32 AM',
        text: 'Uploaded the updated print proof for Alder & Pine monograph covers.',
        attachment: { name: 'alder-monograph-proof-r2.pdf', meta: '9.2 MB · CMYK PDF/X-4', img: 'assets/meridian.jpg', badge: 'In review' },
        reactions: [{ key: 'ok', label: '✓', count: 3, mine: false }]
      }
    ]
  };

  function getChatState(ctx) {
    return (ctx.state.chat ||= {
      channelId: 'design-systems',
      messages: {
        'design-systems': CHAT_SEED['design-systems'].map(m => ({ ...m, reactions: m.reactions.map(r => ({ ...r })) })),
        'client-reviews': CHAT_SEED['client-reviews'].map(m => ({ ...m, reactions: m.reactions.map(r => ({ ...r })) }))
      },
      expandedThread: null,
      activeFormat: { bold: false, italic: false, code: false }
    });
  }

  X.registerPage({
    id: 'chat',
    label: 'Chat',
    icon: 'chat',
    order: 50,
    path: '/chat/design-systems',
    kind: 'app',
    nav: { label: 'Chat', icon: 'chat', group: 'Workspace', count: 4 },
    render(theme, ctx) {
      const kit = K();
      const st = getChatState(ctx);
      const filterText = String(fv(ctx, 'chatSearch', '')).trim().toLowerCase();

      const ch = CHAT_CHANNELS.find(c => c.id === st.channelId);
      const dm = CHAT_DMS.find(d => d.id === st.channelId);
      const isDm = Boolean(dm);
      const heading = isDm ? dm.name : '#' + (ch ? ch.name : 'design-systems');
      const topic = isDm ? `${dm.role} · Northwind Studio` : (ch ? ch.topic : '');

      const feed = st.messages[st.channelId] || [
        {
          id: 'fallback-1',
          author: isDm ? dm.name : 'Mara Quinn',
          role: isDm ? dm.role : 'Design Lead',
          tone: isDm ? dm.tone : 0,
          time: '9:20 AM',
          text: isDm
            ? `Hey Avery — ready whenever you want to walk through the Q4 deliverables for ${dm.role.toLowerCase()} sign-off.`
            : `Channel #${ch ? ch.name : st.channelId} is synced with the current Q4 Studio Sprint milestone.`,
          reactions: [{ key: 'ok', label: '✓', count: 2, mine: false }]
        }
      ];

      const draft = String(fv(ctx, 'chatDraft', ''));

      return {
        mainClass: 'pg-chat-shell',
        main: `<div class="pg-chat">
          <aside class="pg-pane pg-chat-sidebar" data-keep-scroll="chat-sidebar" aria-label="Channels and direct messages">
            <div class="pg-chat-side-head">
              <strong>Messages</strong>
              <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm" data-pg-act="chat:select:dm-mara" aria-label="New message">${ic('edit')}</button>
            </div>

            <label class="pg-search pg-chat-search">
              ${ic('search')}
              <input class="xpg-input" type="search" value="${esc(fv(ctx, 'chatSearch', ''))}" placeholder="Jump to channel…" aria-label="Jump to channel" data-pg-key="chatSearch">
            </label>

            <div class="pg-chat-sec-label">Channels</div>
            <div class="pg-chat-list">
              ${CHAT_CHANNELS.filter(c => !filterText || c.name.includes(filterText)).map(c => {
                const active = st.channelId === c.id;
                return `<button type="button" class="xpg-nav-item pg-chat-chan ${c.unread && !active ? 'is-unread' : ''}" data-pg-act="chat:select:${c.id}" ${active ? 'aria-current="page"' : ''}>
                  ${ic('hash')}
                  <span class="pg-chat-chan-name">${esc(c.name)}</span>
                  ${c.unread && !active ? `<span class="pg-count">${c.unread}</span>` : ''}
                </button>`;
              }).join('')}
            </div>

            <div class="pg-chat-sec-label">Direct messages</div>
            <div class="pg-chat-list">
              ${CHAT_DMS.filter(d => !filterText || d.name.toLowerCase().includes(filterText)).map(d => {
                const active = st.channelId === d.id;
                return `<button type="button" class="xpg-nav-item pg-chat-dm ${d.unread && !active ? 'is-unread' : ''}" data-pg-act="chat:select:${d.id}" ${active ? 'aria-current="page"' : ''}>
                  ${kit.avatar(d.name, d.tone, 'is-sm')}
                  <span class="pg-chat-dm-text">
                    <span class="pg-chat-chan-name">${esc(d.name)}</span>
                    <small class="pg-muted">${esc(d.role)}</small>
                  </span>
                  ${d.unread && !active ? `<span class="pg-count">${d.unread}</span>` : ''}
                </button>`;
              }).join('')}
            </div>
          </aside>

          <section class="pg-chat-main" aria-label="Conversation">
            <header class="pg-chat-head">
              <div class="pg-chat-head-info">
                <h2>${esc(heading)}</h2>
                <span class="pg-small pg-muted pg-chat-topic">${esc(topic)}</span>
              </div>
              <div class="pg-chat-head-actions">
                <div class="pg-avatar-stack">
                  ${kit.avatar('Mara Quinn', 0, 'is-sm')}
                  ${kit.avatar('Jun Park', 2, 'is-sm')}
                  ${kit.avatar('Lena Ortiz', 3, 'is-sm')}
                  ${kit.avatar('Avery Chen', 1, 'is-sm')}
                </div>
                <span class="pg-small pg-muted pg-mono">${ch ? ch.members + ' members' : 'Direct'}</span>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm" aria-label="Pinned messages" data-pg-act="chat:select:design-systems">${ic('pin')}</button>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm" aria-label="Channel details" data-pg-act="chat:select:client-reviews">${ic('info')}</button>
              </div>
            </header>

            <div class="pg-scroll pg-chat-feed" data-keep-scroll="chat-feed">
              <div class="pg-chat-day"><span>Today — October 14</span></div>

              ${feed.map(m => `<article class="pg-chat-msg ${m.cont ? 'is-cont' : ''}">
                <div class="pg-chat-gutter">
                  ${m.cont
                    ? `<span class="pg-chat-cont-time pg-mono">${esc(m.time.replace(/\s*[AP]M/, ''))}</span>`
                    : kit.avatar(m.author, m.tone, '')}
                </div>
                <div class="pg-chat-body">
                  ${m.cont ? '' : `<div class="pg-chat-author-row">
                    <strong>${esc(m.author)}</strong>
                    <span class="xpg-badge" data-tone="draft">${esc(m.role)}</span>
                    <time class="pg-small pg-muted pg-mono">${esc(m.time)}</time>
                  </div>`}
                  <p class="pg-chat-text">${esc(m.text)}</p>

                  ${m.attachment ? `<div class="xpg-card pg-chat-attach">
                    <img class="pg-chat-attach-thumb" src="${esc(m.attachment.img)}" alt="${esc(m.attachment.name)}">
                    <div class="pg-chat-attach-info">
                      <div class="pg-chat-attach-top">
                        <strong>${esc(m.attachment.name)}</strong>
                        <span class="xpg-badge" data-tone="ready">${esc(m.attachment.badge)}</span>
                      </div>
                      <span class="pg-small pg-muted">${esc(m.attachment.meta)}</span>
                    </div>
                    <button type="button" class="xpg-btn pg-btn-sm" data-pg-act="chat:react:${m.id}_up">${ic('download')}<span>Save</span></button>
                  </div>` : ''}

                  ${m.reactions && m.reactions.length ? `<div class="pg-chat-reacts">
                    ${m.reactions.map(r => `<button type="button" class="pg-chat-react ${r.mine ? 'is-mine' : ''}" data-pg-act="chat:react:${m.id}_${r.key}">
                      <span>${esc(r.label)}</span>
                      <span class="pg-mono">${r.count}</span>
                    </button>`).join('')}
                  </div>` : ''}

                  ${m.replies ? `<div class="pg-chat-thread-wrap">
                    <button type="button" class="pg-chat-thread-btn" data-pg-act="chat:toggleThread:${m.id}">
                      <span class="pg-avatar-stack">
                        ${m.replies.people.map(([n, t]) => kit.avatar(n, t, 'is-sm')).join('')}
                      </span>
                      <strong class="pg-link">${m.replies.count} replies</strong>
                      <span class="pg-small pg-muted">Last reply ${esc(m.replies.last)}</span>
                      <span class="pg-small pg-muted pg-chat-thread-chevron">${ic(st.expandedThread === m.id ? 'chevronDown' : 'chevronRight')}</span>
                    </button>
                    ${st.expandedThread === m.id ? `<div class="pg-chat-thread-preview pg-small">${esc(m.replies.preview)}</div>` : ''}
                  </div>` : ''}
                </div>
              </article>`).join('')}
            </div>

            <div class="pg-chat-typing pg-small pg-muted" aria-live="polite">
              ${ic('edit')}
              <span><strong>Lena Ortiz</strong> is typing…</span>
            </div>

            <footer class="pg-chat-composer">
              <div class="pg-chat-format" role="toolbar" aria-label="Message formatting">
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm ${st.activeFormat.bold ? 'is-active' : ''}" data-pg-act="chat:fmt:bold" aria-label="Bold">${ic('bold')}</button>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm ${st.activeFormat.italic ? 'is-active' : ''}" data-pg-act="chat:fmt:italic" aria-label="Italic">${ic('italic')}</button>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm ${st.activeFormat.code ? 'is-active' : ''}" data-pg-act="chat:fmt:code" aria-label="Code">${ic('code')}</button>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm" data-pg-act="chat:fmt:link" aria-label="Insert link">${ic('link')}</button>
                <span class="pg-spacer"></span>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm" data-pg-act="chat:fmt:at" aria-label="Mention teammate">${ic('at')}</button>
                <button type="button" class="xpg-btn xpg-btn-ghost xpg-btn-icon pg-btn-sm" data-pg-act="chat:fmt:clip" aria-label="Attach file">${ic('clip')}</button>
              </div>
              <div class="pg-chat-compose-row">
                <input
                  class="xpg-input pg-chat-input"
                  type="text"
                  value="${esc(draft)}"
                  placeholder="Message ${esc(heading)}…"
                  aria-label="Message ${esc(heading)}"
                  data-pg-key="chatDraft">
                <button type="button" class="xpg-btn xpg-btn-primary" data-pg-act="chat:send:go">
                  ${ic('send')}<span>Send</span>
                </button>
              </div>
              <div class="pg-chat-compose-hint pg-small pg-muted">
                <span>Press Send to post as <strong>Avery Chen</strong></span>
                <span class="pg-mono">Markdown supported</span>
              </div>
            </footer>
          </section>
        </div>`
      };
    },
    actions: {
      select(id, _ev, ctx) {
        const st = getChatState(ctx);
        st.channelId = id;
        const ch = CHAT_CHANNELS.find(c => c.id === id);
        if (ch) ch.unread = 0;
        const dm = CHAT_DMS.find(d => d.id === id);
        if (dm) dm.unread = 0;
      },
      react(arg, _ev, ctx) {
        const st = getChatState(ctx);
        const [msgId, key] = String(arg).split('_');
        const list = st.messages[st.channelId];
        if (!list) return;
        const msg = list.find(m => m.id === msgId);
        if (!msg) return;
        const r = msg.reactions.find(x => x.key === key);
        if (r) {
          r.mine = !r.mine;
          r.count += r.mine ? 1 : -1;
        }
      },
      toggleThread(id, _ev, ctx) {
        const st = getChatState(ctx);
        st.expandedThread = st.expandedThread === id ? null : id;
      },
      fmt(kind, _ev, ctx) {
        const st = getChatState(ctx);
        if (kind in st.activeFormat) st.activeFormat[kind] = !st.activeFormat[kind];
      },
      send(_arg, _ev, ctx) {
        const st = getChatState(ctx);
        const raw = String(fv(ctx, 'chatDraft', '')).trim();
        const text = raw || 'Looks great — marking v2.4 ready for studio rollout.';
        if (!st.messages[st.channelId]) st.messages[st.channelId] = [];
        const list = st.messages[st.channelId];
        const prev = list[list.length - 1];
        list.push({
          id: 'msg-' + Date.now(),
          author: 'Avery Chen',
          role: 'Creative Director',
          tone: 1,
          time: 'Just now',
          cont: Boolean(prev && prev.author === 'Avery Chen'),
          text,
          reactions: []
        });
        if (ctx.form) ctx.form.chatDraft = '';
      }
    }
  });
})();

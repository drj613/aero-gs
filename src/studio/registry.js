(function () {
  const packs = new Map();
  const themes = [];

  const LAB_CONTROLS = [
    // Lighting
    { id: 'lightAngle', label: 'Light angle', group: 'Lighting', unit: 'deg', min: 90, max: 220, step: 5, css: v => `${v}deg`, varName: '--t-light-angle' },
    { id: 'gloss', label: 'Specular gloss', group: 'Lighting', unit: '%', min: 0, max: 100, step: 1, css: v => (v / 100).toFixed(2), varName: '--t-gloss' },
    { id: 'rim', label: 'Rim light', group: 'Lighting', unit: '%', min: 0, max: 100, step: 1, css: v => (v / 100).toFixed(2), varName: '--t-rim' },
    { id: 'shadow', label: 'Shadow depth', group: 'Lighting', unit: 'px', min: 0, max: 36, step: 1, css: v => `${v}px`, varName: '--t-shadow' },
    // Surface & Glass
    { id: 'shellOpacity', label: 'Shell opacity', group: 'Glass', unit: '%', min: 15, max: 100, step: 1, css: v => (v / 100).toFixed(2), varName: '--t-shell-opacity' },
    { id: 'blur', label: 'Backdrop blur', group: 'Glass', unit: 'px', min: 0, max: 40, step: 1, css: v => `${v}px`, varName: '--t-blur' },
    { id: 'surfaceOpacity', label: 'Content backing', group: 'Glass', unit: '%', min: 65, max: 100, step: 1, css: v => (v / 100).toFixed(2), varName: '--t-surface-opacity' },
    { id: 'tint', label: 'Accent tint', group: 'Glass', unit: '%', min: 0, max: 100, step: 1, css: v => `${v}%`, varName: '--t-tint' },
    // Lens Optics
    { id: 'bend', label: 'Edge refraction', group: 'Optics', unit: 'px', min: 0, max: 20, step: 1, css: v => `${v}px`, varName: '--t-bend' },
    { id: 'zoom', label: 'Magnification', group: 'Optics', unit: '%', min: 0, max: 40, step: 1, css: v => (1 + v / 100).toFixed(2), varName: '--t-zoom' },
    { id: 'spring', label: 'Press spring', group: 'Optics', unit: '%', min: 0, max: 100, step: 1, css: v => (v / 100).toFixed(2), varName: '--t-spring' },
    // Geometry & Rhythm
    { id: 'windowRadius', label: 'Window radius', group: 'Geometry', unit: 'px', min: 0, max: 32, step: 1, css: v => `${v}px`, varName: '--t-window-radius' },
    { id: 'controlRadius', label: 'Control radius', group: 'Geometry', unit: 'px', min: 0, max: 24, step: 1, css: v => `${v}px`, varName: '--t-control-radius' },
    { id: 'frameWidth', label: 'Frame width', group: 'Geometry', unit: 'px', min: 1, max: 12, step: 1, css: v => `${v}px`, varName: '--t-frame-width' },
    { id: 'controlHeight', label: 'Control height', group: 'Geometry', unit: 'px', min: 28, max: 44, step: 1, css: v => `${v}px`, varName: '--t-control-height' },
    { id: 'spacing', label: 'Spacing scale', group: 'Geometry', unit: 'px', min: 6, max: 20, step: 1, css: v => `${v}px`, varName: '--t-spacing' }
  ];

  const DEFAULT_TUNING = {
    lightAngle: 145, gloss: 50, rim: 65, shadow: 16,
    shellOpacity: 62, blur: 18, surfaceOpacity: 96, tint: 30,
    bend: 10, zoom: 14, spring: 60,
    windowRadius: 14, controlRadius: 8, frameWidth: 5, controlHeight: 34, spacing: 12
  };

  const BACKDROPS = [
    { id: 'theme', label: 'Theme default' },
    { id: 'sky', label: 'Bliss Sky' },
    { id: 'aurora', label: 'Aero Aurora' },
    { id: 'obsidian', label: 'Obsidian Mesh' },
    { id: 'meadow', label: 'Field Photo' },
    { id: 'facet', label: 'Sapphire Glass' },
    { id: 'neutral', label: 'Neutral Grid' }
  ];

  // Higher-resolution rounded bezel displacement map (192x64) for smoother refraction
  let bezelDataUrl = null;
  function getBezelDataUrl() {
    if (bezelDataUrl !== null) return bezelDataUrl;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 96;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (!ctx) return (bezelDataUrl = '');
      const img = ctx.createImageData(canvas.width, canvas.height);
      const r = canvas.height / 2;
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const cx = Math.min(canvas.width - r, Math.max(r, x + 0.5));
          const dx = x + 0.5 - cx;
          const dy = y + 0.5 - r;
          const dist = Math.hypot(dx, dy) || 1;
          const norm = Math.max(0, Math.min(1, (dist - r * 0.46) / (r * 0.54)));
          const bend = norm * norm * (3 - 2 * norm); // smoothstep cubic
          const idx = (y * canvas.width + x) * 4;
          img.data[idx] = Math.round(128 - 127 * bend * (dx / dist));
          img.data[idx + 1] = Math.round(128 - 127 * bend * (dy / dist));
          img.data[idx + 2] = 128;
          img.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      bezelDataUrl = canvas.toDataURL();
    } catch {
      bezelDataUrl = '';
    }
    return bezelDataUrl;
  }

  function lensFilter(strength) {
    const s = Math.round(Number(strength) || 0);
    const url = getBezelDataUrl();
    if (!s || !url) return 'none';
    const id = `xpg-bezel-${s}`;
    if (!document.getElementById(id)) {
      let defs = document.getElementById('xpg-optics-defs');
      if (!defs) {
        document.body.insertAdjacentHTML(
          'afterbegin',
          '<svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true"><defs id="xpg-optics-defs"></defs></svg>'
        );
        defs = document.getElementById('xpg-optics-defs');
      }
      defs.insertAdjacentHTML(
        'beforeend',
        `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
          `<feImage href="${url}" width="100%" height="100%" preserveAspectRatio="none" result="bezel"/>` +
          `<feDisplacementMap in="SourceGraphic" in2="bezel" scale="${s}" xChannelSelector="R" yChannelSelector="G"/>` +
        `</filter>`
      );
    }
    return `url(#${id})`;
  }

  function registerThemePack(packId, list) {
    if (!Array.isArray(list)) return;
    packs.set(packId, list);
    for (const raw of list) {
      if (!raw || !raw.id) continue;
      const normalized = {
        ...raw,
        packId,
        author: raw.author || packId,
        family: raw.family || (raw.sources?.xp === 0 ? 'aero-glass' : 'tri-blend'),
        sources: {
          xp: Number(raw.sources?.xp ?? 0),
          aero: Number(raw.sources?.aero ?? 50),
          glass: Number(raw.sources?.glass ?? 50)
        },
        accent: raw.accent || '#2563eb',
        swatches: Array.isArray(raw.swatches) && raw.swatches.length
          ? raw.swatches
          : [raw.accent || '#2563eb', '#0f766e', '#6d28d9', '#b45309', '#be123c'],
        tuning: { ...DEFAULT_TUNING, ...(raw.tuning || {}) },
        capabilities: (() => {
          const raw0 = raw.capabilities || {};
          return {
            headerStyle: raw0.headerStyle || raw0.captionStyle || 'aero', // 'aero' | 'luna' | 'capsule' | 'minimal'
            glassBottomBar: raw0.glassBottomBar ?? raw0.glassFooterStrip ?? false,
            groupedFieldsets: raw0.groupedFieldsets ?? false,
            iconStyle: raw0.iconStyle || 'dimensional'
          };
        })(),
        rationale: {
          thesis: raw.description || '',
          fromXP: raw.sources?.xp === 0 ? 'None — 0% XP' : '',
          fromAero: '',
          fromGlass: '',
          typography: '',
          ...(raw.rationale || {})
        }
      };
      const existing = themes.findIndex(t => t.id === normalized.id);
      if (existing >= 0) themes[existing] = normalized;
      else themes.push(normalized);
    }
  }

  function materialTokens(theme, tuningOverrides = {}, accentOverride = null) {
    const merged = { ...theme.tuning, ...tuningOverrides };
    const accent = accentOverride || theme.accent;
    const entries = [['--t-accent', accent]];
    for (const ctrl of LAB_CONTROLS) {
      const val = merged[ctrl.id] ?? DEFAULT_TUNING[ctrl.id];
      entries.push([ctrl.varName, ctrl.css(val)]);
    }
    return entries;
  }

  function buildInlineStyle(theme, tuningOverrides = {}, accentOverride = null) {
    const entries = materialTokens(theme, tuningOverrides, accentOverride);
    entries.push(['--t-photo-filter', lensFilter(tuningOverrides.bend ?? theme.tuning.bend)]);
    return entries.map(([k, v]) => `${k}:${v}`).join(';');
  }

  // WCAG 2.1 contrast calculation helpers
  function parseRgba(str) {
    if (!str) return null;
    const m = str.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)/i);
    if (!m) return null;
    let a = 1;
    if (m[4] !== undefined) {
      a = m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    }
    return { r: parseFloat(m[1]), g: parseFloat(m[2]), b: parseFloat(m[3]), a };
  }

  function compositeOver(fg, bg) {
    const a = fg.a ?? 1;
    return {
      r: fg.r * a + bg.r * (1 - a),
      g: fg.g * a + bg.g * (1 - a),
      b: fg.b * a + bg.b * (1 - a),
      a: 1
    };
  }

  function relLuminance({ r, g, b }) {
    const [rs, gs, bs] = [r, g, b].map(c => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }

  function contrastRatio(c1, c2) {
    if (!c1 || !c2) return null;
    const l1 = relLuminance(c1);
    const l2 = relLuminance(c2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  let colorContext;
  function resolveColor(colorString, containerEl) {
    if (!colorString) return null;
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;width:0;height:0;';
    probe.style.color = colorString;
    (containerEl || document.body).appendChild(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    const rgba = parseRgba(computed);
    if (rgba) return rgba;
    // A computed color-mix can serialize as color(srgb ...) or oklab(...).
    // Let the browser convert those colors to the sRGB channels used for contrast.
    if (!colorContext) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 1;
      colorContext = canvas.getContext('2d', { willReadFrequently: true });
    }
    if (!colorContext) return null;
    colorContext.clearRect(0, 0, 1, 1);
    colorContext.fillStyle = computed;
    colorContext.fillRect(0, 0, 1, 1);
    const [r, g, b, alpha] = colorContext.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: alpha / 255 };
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  window.XPG = {
    packs,
    themes,
    LAB_CONTROLS,
    DEFAULT_TUNING,
    BACKDROPS,
    registerThemePack,
    getTheme: id => themes.find(t => t.id === id),
    lensFilter,
    materialTokens,
    buildInlineStyle,
    parseRgba,
    compositeOver,
    contrastRatio,
    resolveColor,
    esc
  };
})();

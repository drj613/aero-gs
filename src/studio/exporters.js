(function () {
  const SEMANTIC_TOKENS = [
    { name: '--xpg-backdrop', group: 'surface', type: 'color', desc: 'Desktop backdrop behind glass' },
    { name: '--xpg-shell-bg', group: 'surface', type: 'color', desc: 'Window frame chrome' },
    { name: '--xpg-surface', group: 'surface', type: 'color', desc: 'Primary document canvas' },
    { name: '--xpg-surface-raised', group: 'surface', type: 'color', desc: 'Elevated cards and panels' },
    { name: '--xpg-surface-sunken', group: 'surface', type: 'color', desc: 'Inputs, wells, and tracks' },
    { name: '--xpg-chrome-strip', group: 'surface', type: 'color', desc: 'Toolbar / command bar' },
    { name: '--xpg-glass-bg', group: 'surface', type: 'color', desc: 'Floating Liquid Glass bar' },
    { name: '--xpg-ink', group: 'ink', type: 'color', desc: 'Primary text' },
    { name: '--xpg-ink-muted', group: 'ink', type: 'color', desc: 'Secondary / metadata text' },
    { name: '--xpg-ink-caption', group: 'ink', type: 'color', desc: 'Window caption lettering' },
    { name: '--xpg-ink-on-accent', group: 'ink', type: 'color', desc: 'Text on primary accent CTA' },
    { name: '--xpg-border', group: 'border', type: 'color', desc: 'Standard hairline border' },
    { name: '--xpg-border-strong', group: 'border', type: 'color', desc: 'Emphasized control edge' },
    { name: '--xpg-rim-light', group: 'lighting', type: 'color', desc: 'Top-left specular rim' },
    { name: '--xpg-rim-shadow', group: 'lighting', type: 'color', desc: 'Bottom-right grounded rim' },
    { name: '--xpg-focus-ring', group: 'state', type: 'color', desc: 'Keyboard focus ring' },
    { name: '--xpg-accent-fill', group: 'state', type: 'color', desc: 'Primary CTA / active fill' },
    { name: '--xpg-selection-bg', group: 'state', type: 'color', desc: 'Selected row / item fill' },
    { name: '--xpg-selection-ink', group: 'state', type: 'color', desc: 'Selected row / item text' },
    { name: '--xpg-selection-border', group: 'state', type: 'color', desc: 'Selected row outline' },
    { name: '--xpg-hover-bg', group: 'state', type: 'color', desc: 'Interactive hover surface' },
    { name: '--xpg-hover-border', group: 'state', type: 'color', desc: 'Interactive hover rim' },
    { name: '--xpg-font-ui', group: 'typography', type: 'fontFamily', desc: 'Body & control typeface' },
    { name: '--xpg-font-display', group: 'typography', type: 'fontFamily', desc: 'Heading typeface' },
    { name: '--xpg-font-caption', group: 'typography', type: 'fontFamily', desc: 'Window caption typeface' },
    { name: '--xpg-tracking-display', group: 'typography', type: 'dimension', desc: 'Display heading tracking' }
  ];

  function sampleThemeTokens(theme, tuning, accent, appearance) {
    const host = document.createElement('div');
    host.className = 'xpg-canvas';
    host.dataset.theme = theme.id;
    host.dataset.appearance = appearance;
    host.style.cssText = `position:fixed;left:-9999px;top:-9999px;visibility:hidden;color-scheme:${appearance};` +
      window.XPG.buildInlineStyle(theme, tuning, accent);
    document.body.appendChild(host);
    const cs = getComputedStyle(host);
    const out = {};
    for (const t of SEMANTIC_TOKENS) {
      out[t.name] = cs.getPropertyValue(t.name).trim();
    }
    host.remove();
    return out;
  }

  function exportCSS(theme, tuning, accent) {
    const merged = { ...theme.tuning, ...tuning };
    const light = sampleThemeTokens(theme, merged, accent, 'light');
    const dark = sampleThemeTokens(theme, merged, accent, 'dark');

    const lines = [
      `/* ${theme.name} (${theme.id}) — Exported from XPG Design System Studio */`,
      `/* Family: ${theme.family} · Sources: XP ${theme.sources.xp}% / Aero ${theme.sources.aero}% / Glass ${theme.sources.glass}% */`,
      '',
      `[data-theme="${theme.id}"] {`,
      `  /* Material & Geometry Tokens */`,
      `  --t-accent: ${accent || theme.accent};`,
      ...window.XPG.LAB_CONTROLS.map(c => `  ${c.varName}: ${c.css(merged[c.id])};`),
      '',
      `  /* Semantic Light Tokens */`,
      ...SEMANTIC_TOKENS.filter(t => light[t.name]).map(t => `  ${t.name}: ${light[t.name]};`),
      `}`,
      '',
      `[data-theme="${theme.id}"][data-appearance="dark"] {`,
      `  /* Semantic Dark Tokens */`,
      ...SEMANTIC_TOKENS
        .filter(t => dark[t.name] && dark[t.name] !== light[t.name])
        .map(t => `  ${t.name}: ${dark[t.name]};`),
      `}`
    ];
    return lines.join('\n');
  }

  function exportDTCGJson(theme, tuning, accent) {
    const merged = { ...theme.tuning, ...tuning };
    const light = sampleThemeTokens(theme, merged, accent, 'light');
    const dark = sampleThemeTokens(theme, merged, accent, 'dark');

    const doc = {
      $schema: 'https://tr.designtokens.org/format/',
      $description: `${theme.name} — ${theme.description}`,
      $extensions: {
        'xpg.studio': {
          id: theme.id,
          author: theme.author,
          family: theme.family,
          sources: theme.sources,
          capabilities: theme.capabilities
        }
      },
      material: {},
      semantic: { light: {}, dark: {} }
    };

    doc.material.accent = { $type: 'color', $value: accent || theme.accent };
    for (const c of window.XPG.LAB_CONTROLS) {
      doc.material[c.id] = {
        $type: c.unit === 'px' ? 'dimension' : 'number',
        $value: c.unit ? `${merged[c.id]}${c.unit}` : merged[c.id],
        $description: `${c.group}: ${c.label}`
      };
    }

    for (const t of SEMANTIC_TOKENS) {
      const key = t.name.replace(/^--xpg-/, '');
      if (light[t.name]) {
        doc.semantic.light[key] = { $type: t.type, $value: light[t.name], $description: t.desc };
      }
      if (dark[t.name]) {
        doc.semantic.dark[key] = { $type: t.type, $value: dark[t.name], $description: t.desc };
      }
    }
    return JSON.stringify(doc, null, 2);
  }

  function downloadText(filename, content, mime = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  window.XPG.SEMANTIC_TOKENS = SEMANTIC_TOKENS;
  window.XPG.sampleThemeTokens = sampleThemeTokens;
  window.XPG.exportCSS = exportCSS;
  window.XPG.exportDTCGJson = exportDTCGJson;
  window.XPG.downloadText = downloadText;
})();

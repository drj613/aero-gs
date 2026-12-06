window.XPG.registerThemePack('neon', [
  {
    id: 'neon-solarium',
    name: 'Solarium',
    author: 'neon',
    family: 'tri-blend',
    tagline: 'Sunlit soft-plastic, glazed in crystal',
    description:
      'Windows XP Luna’s approachable semantic clarity and warm cream command chrome, glazed inside an Aero-beveled translucent crown and lifted by floating Liquid Glass tab and slider lenses.',
    rationale: {
      thesis:
        'Solarium preserves XP’s greatest ergonomic gift—instant visual legibility of every control role through tactile warmth and semantic color—while replacing opaque 2001 plastic with sunlit Aero crystal bevels and curved Liquid Glass focal lenses.',
      fromXP:
        'Shouldered top-rounded window frame, ruby-red Close button with crisp white cross, warm parchment command strips over quiet paper panes, pale inner-rimmed default button distinct from solid selection, amber hover keylines, Explorer task-group sidebar, legend-in-border fieldsets, and segmented emerald progress blocks.',
      fromAero:
        'Translucent glazed perimeter taking ambient color from the sunlit backdrop, double-beveled outer/inner frame hairlines, subtle upper specular crown, and glowing hover wash.',
      fromGlass:
        'Curved refractive tab-lens pill, translucent droplet slider thumb, directional rim-light modulation, and smooth springy contact feedback without obscuring dense form text.',
      typography:
        'Trebuchet MS bold window captions paired with Tahoma and Segoe UI body typography for compact, high-clarity domestic warmth at a 12px readability floor.'
    },
    sources: { xp: 48, aero: 26, glass: 26 },
    accent: '#1e56c5',
    swatches: ['#1e56c5', '#266b2b', '#9a4408', '#6d28d9', '#b91c1c'],
    tuning: {
      lightAngle: 155,
      gloss: 62,
      rim: 58,
      shadow: 16,
      shellOpacity: 82,
      blur: 12,
      surfaceOpacity: 99,
      tint: 68,
      bend: 6,
      zoom: 10,
      spring: 48,
      windowRadius: 12,
      controlRadius: 6,
      frameWidth: 5,
      controlHeight: 32,
      spacing: 11
    },
    capabilities: {
      captionStyle: 'luna',
      windowControls: true,
      glassFooterStrip: false,
      placesSidebar: true,
      groupedFieldsets: true,
      iconStyle: 'glossy'
    }
  },
  {
    id: 'neon-meridian',
    name: 'Meridian',
    author: 'neon',
    family: 'tri-blend',
    tagline: 'Precision crystal bezel, tactile command',
    description:
      'An instrument-grade Windows 7 Aero workstation with crisp double-beveled glass perimeters and 50% specular horizons, anchored by XP’s unambiguous control roles and Liquid Glass concentric lenses.',
    rationale: {
      thesis:
        'Meridian resolves the classic Aero readability trade-off by giving every interactive boundary XP’s unmistakable semantic distinction (default vs. selected vs. focused) while letting Aero’s architectural glass perimeter and Liquid Glass’s floating capsules organize the workspace.',
      fromXP:
        'Unmistakable pale-faced default command button with inner cobalt keyline, subtle warm-amber active tab and column hover cues, crisp bordered form wells, and disciplined Explorer hierarchy.',
      fromAero:
        'Flush upper caption button bar with glowing cyan/crimson states, 50% hard-stop glossy reflection horizon on buttons and chrome, luminous caption halo, extended lower glass transport strip, and glossy emerald progress wave.',
      fromGlass:
        'Concentric inner-to-outer corner derivation, floating pill segmented tab rail with sliding optical lens, magnifying refractive slider bead, and clean glass-over-content boundary discipline.',
      typography:
        'Segoe UI humanist sans with tight display tracking and clear size hierarchy—deep sapphire instruction headings over quiet cool-paper or dark marine-slate content.'
    },
    sources: { xp: 24, aero: 46, glass: 30 },
    accent: '#0e5eb3',
    swatches: ['#0e5eb3', '#0d6e67', '#4338ca', '#b41c24', '#3f4d5e'],
    tuning: {
      lightAngle: 138,
      gloss: 72,
      rim: 76,
      shadow: 20,
      shellOpacity: 62,
      blur: 20,
      surfaceOpacity: 97,
      tint: 42,
      bend: 9,
      zoom: 14,
      spring: 55,
      windowRadius: 12,
      controlRadius: 7,
      frameWidth: 7,
      controlHeight: 33,
      spacing: 12
    },
    capabilities: {
      captionStyle: 'aero',
      windowControls: true,
      glassFooterStrip: true,
      placesSidebar: true,
      groupedFieldsets: false,
      iconStyle: 'dimensional'
    }
  },
  {
    id: 'neon-porcelain',
    name: 'Porcelain',
    author: 'neon',
    family: 'tri-blend',
    tagline: 'Floating glass pills on glazed stoneware',
    description:
      'Liquid Glass concentric capsules and luminous optical lenses paired with glazed ceramic-ivory (or kiln-dark obsidian) content surfaces, subtle Aero edge glints, and XP’s honest tactile semantics.',
    rationale: {
      thesis:
        'Porcelain leads with Apple Liquid Glass’s curved floating optics and concentric spatial geometry, then warms and grounds the document layer with stoneware ceramic tactility and XP’s clear color-coded affordances so controls feel handcrafted rather than clinical.',
      fromXP:
        'Warm Homestead-inspired earth-and-jade semantic accents, etched legend-in-border fieldsets, unmistakable inner-ringed default command face, crimson close jewel, and honest depressed active states.',
      fromAero:
        'Sharp 1px outer-dark/inner-bright architectural edge hairlines and subtle directional glass glaze across floating command bars and chrome transitions.',
      fromGlass:
        'Floating capsule caption header, generous concentric radii stepping down by frame width, refracting glass switch thumbs and sliding tab lenses, directional edge rim-light, and elastic spring responsiveness.',
      typography:
        'Clean modern sans-serif UI controls paired with editorial Georgia serif display headings, bridging studio print craft with contemporary floating optics.'
    },
    sources: { xp: 18, aero: 24, glass: 58 },
    accent: '#276454',
    swatches: ['#276454', '#a34122', '#4843b5', '#854806', '#9f1239'],
    tuning: {
      lightAngle: 148,
      gloss: 48,
      rim: 82,
      shadow: 22,
      shellOpacity: 56,
      blur: 24,
      surfaceOpacity: 98,
      tint: 24,
      bend: 13,
      zoom: 18,
      spring: 78,
      windowRadius: 24,
      controlRadius: 14,
      frameWidth: 8,
      controlHeight: 36,
      spacing: 14
    },
    capabilities: {
      captionStyle: 'capsule',
      windowControls: true,
      glassFooterStrip: false,
      placesSidebar: false,
      groupedFieldsets: true,
      iconStyle: 'dimensional'
    }
  },
  {
    id: 'neon-glacier',
    name: 'Glacier Prism',
    author: 'neon',
    family: 'aero-glass',
    tagline: 'Crystalline Aero streaks, fluid lenses',
    description:
      'Pure luminous synthesis of Windows 7 Aero’s diagonal glass reflections, sharp double-beveled crystal perimeters, and lower transport deck with Apple Liquid Glass’s curved floating pills and refractive lenses.',
    rationale: {
      thesis:
        'With zero XP heritage, Glacier Prism marries Aero’s architectural diamond-cut glass planes and hard specular streaks directly to Liquid Glass’s fluid curved lenses—achieving crisp optical depth where every reflection serves spatial hierarchy.',
      fromXP: 'None — 0% XP.',
      fromAero:
        'Diagonal white specular streaks across translucent window borders, crisp double-beveled inner/outer crystal hairlines, flush luminous caption controls, 50% hard-stop glossy command faces, extended Photo-Viewer glass footer strip, and translucent sapphire row selection pills.',
      fromGlass:
        'Curved floating segmented controls, concentric inner corner alignment, clear refractive slider beads and photo action lenses, dispersion-kissed specular rims, and strict solid-surface protection behind tables and forms.',
      typography:
        'Airy Segoe UI and SF Pro Display sans-serif with crisp weight contrast, clean tracking, and subtle luminous caption halos over bright glass.'
    },
    sources: { xp: 0, aero: 62, glass: 38 },
    accent: '#025fb3',
    swatches: ['#025fb3', '#0c6b84', '#4338ca', '#046c4e', '#a81451'],
    tuning: {
      lightAngle: 130,
      gloss: 82,
      rim: 84,
      shadow: 24,
      shellOpacity: 52,
      blur: 22,
      surfaceOpacity: 96,
      tint: 48,
      bend: 12,
      zoom: 18,
      spring: 64,
      windowRadius: 14,
      controlRadius: 9,
      frameWidth: 8,
      controlHeight: 34,
      spacing: 12
    },
    capabilities: {
      captionStyle: 'aero',
      windowControls: true,
      glassFooterStrip: true,
      placesSidebar: true,
      groupedFieldsets: false,
      iconStyle: 'dimensional'
    }
  },
  {
    id: 'neon-halo',
    name: 'Liquid Halo',
    author: 'neon',
    family: 'aero-glass',
    tagline: 'Weightless curved lenses, luminous rims',
    description:
      'Ultra-fluid Liquid Glass spatial capsules, high-refraction moving lenses, and monochrome adaptive glyphs sharpened by Windows 7 Aero’s crisp optical perimeter halos and backlit active glows.',
    rationale: {
      thesis:
        'Liquid Halo pushes Apple’s 2025 Liquid Glass aesthetic to its purest concentric capsule form while borrowing Aero’s optical edge discipline—crisp luminous rim halos and backlit glass glows—so weightless controls never lose silhouette or contrast.',
      fromXP: 'None — 0% XP.',
      fromAero:
        'Optical edge clarity through double inner/outer specular hairlines, backlit luminous hover and active glass halos, extended translucent lower transport strip, and smooth tinted glass depth.',
      fromGlass:
        'Generous concentric capsule geometry, minimal frameless header rhythm, thick curved refractive tab and slider lenses, scrim-protected Clear glass photo overlays, monochrome adaptive iconography, and spring-tuned touch flex.',
      typography:
        'System SF Pro Display and Inter-class neo-grotesque with left-aligned semibold display headings, tight optical tracking, and crisp monochrome contrast on glass.'
    },
    sources: { xp: 0, aero: 28, glass: 72 },
    accent: '#513cd6',
    swatches: ['#513cd6', '#0c56d0', '#0a6e66', '#b01552', '#9e4706'],
    tuning: {
      lightAngle: 142,
      gloss: 54,
      rim: 92,
      shadow: 28,
      shellOpacity: 44,
      blur: 30,
      surfaceOpacity: 95,
      tint: 22,
      bend: 16,
      zoom: 24,
      spring: 86,
      windowRadius: 28,
      controlRadius: 20,
      frameWidth: 9,
      controlHeight: 38,
      spacing: 15
    },
    capabilities: {
      captionStyle: 'minimal',
      windowControls: false,
      glassFooterStrip: true,
      placesSidebar: false,
      groupedFieldsets: false,
      iconStyle: 'monochrome'
    }
  }
]);

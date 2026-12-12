window.XPG.registerThemePack('core', [
  {
    id: 'iris',
    name: 'Iris',
    author: 'core',
    family: 'aero-glass',
    tagline: 'Soft violet glass, rounded controls, and a plum dark mode.',
    description: 'Floating Liquid Glass toolbars and segmented controls perched above crisp, opaque gallery cards with Aero glossy icon badges and plum dark surfaces.',
    preview: {
      light: 'linear-gradient(127deg, #bfe8f4, #d0d7f8 48%, #ebdcf4 82%)',
      dark: 'linear-gradient(127deg, #1b3645, #2e294d 50%, #442c4d 85%)'
    },
    rationale: {
      thesis: 'Assigns translucent glass strictly to floating control groups while keeping content cards solid and sharp, accented by plum-violet dark surfaces.',
      fromXP: 'None — 0% XP.',
      fromAero: 'Glossy 51%/52% reflective title bar sheen, dimensional beveled caption icon chip, and crisp outer frame border.',
      fromGlass: 'Floating frosted glass toolbars, sliding lens tabs, generous corner radius, and adaptive dark plum paper.',
      typography: 'System humanist sans-serif with clean uppercase micro-labels and balanced display tracking.'
    },
    sources: { xp: 0, aero: 35, glass: 65 },
    accent: '#5b4fd6',
    swatches: ['#5b4fd6', '#245b9e', '#0e7c86', '#9d4edd', '#b84a62'],
    tuning: {
      lightAngle: 148, gloss: 48, rim: 76, shadow: 16,
      shellOpacity: 52, blur: 14, surfaceOpacity: 100, tint: 24,
      bend: 9, zoom: 16, spring: 65,
      windowRadius: 20, controlRadius: 11, frameWidth: 5, controlHeight: 38, spacing: 14
    },
    capabilities: {
      headerStyle: 'aero',
      glassBottomBar: false,
      groupedFieldsets: false,
      iconStyle: 'glossy'
    }
  },
  {
    id: 'glacier-prism',
    name: 'Glacier Prism',
    author: 'core',
    family: 'aero-glass',
    tagline: 'Crystal blue glass, sculpted pills, and bright reflections.',
    description: 'Zero-XP fusion pairing Windows 7 Aero’s diagonal specular glass streaks, diamond-cut double bevels, and Photo-Viewer glass deck with Apple Liquid Glass’s pill controls and luminous rims.',
    preview: {
      light: 'linear-gradient(145deg, #0b5cb5 0%, #2b9be3 45%, #9be2fa 100%)',
      dark: 'linear-gradient(145deg, #061324 0%, #0e3454 52%, #0e586e 100%)'
    },
    rationale: {
      thesis: 'Pairs Aero’s architectural perimeter streaks and crisp 50% button horizon directly with Liquid Glass’s curved floating pills, dispersion rims, and backlit arctic clarity.',
      fromXP: 'None — 0% XP.',
      fromAero: 'Multi-band diagonal glass streaks tracking --t-light-angle, diamond-cut double frame bevel, luminous caption halo, Photo-Viewer footer deck, and glossy crystal buttons.',
      fromGlass: 'Floating pill tab rail, translucent slider thumb, concentric curvature, and scrim-protected photo action lenses.',
      typography: 'Segoe UI / SF Pro Display with clean optical tracking (-0.02em).'
    },
    sources: { xp: 0, aero: 62, glass: 38 },
    accent: '#025fb3',
    swatches: ['#025fb3', '#0c6b84', '#4338ca', '#046c4e', '#a81451'],
    tuning: {
      lightAngle: 130, gloss: 78, rim: 84, shadow: 18,
      shellOpacity: 54, blur: 14, surfaceOpacity: 97, tint: 46,
      bend: 10, zoom: 16, spring: 60,
      windowRadius: 16, controlRadius: 9, frameWidth: 6, controlHeight: 36, spacing: 13
    },
    capabilities: {
      headerStyle: 'aero',
      glassBottomBar: true,
      groupedFieldsets: false,
      iconStyle: 'dimensional'
    }
  },
  {
    id: 'glacier-hall',
    name: 'Glacier Hall',
    author: 'core',
    family: 'aero-glass',
    tagline: 'Frosted steel, fine bevels, and an airy type scale.',
    description: 'Zero-XP synthesis where Aero handles fixed architectural structure—wide icy perimeter, double inner edge, diagonal streaks—and Liquid Glass fuses caption buttons and moving lenses into clear glass pills.',
    preview: {
      light: 'linear-gradient(155deg, #e8f5fc 0%, #a9d5ec 52%, #5a9bc4 100%)',
      dark: 'linear-gradient(155deg, #040d19 0%, #0a253d 52%, #0f3d56 100%)'
    },
    rationale: {
      thesis: 'Divides responsibility cleanly: Aero governs the fixed architectural shell and glowing default commands, while Liquid Glass governs grouped controls and moving refractive lenses.',
      fromXP: 'None — 0% XP.',
      fromAero: 'Wide ice-tinted perimeter with hard light-angle streaks, dark-then-white double inner edge, soft caption glow plate, Aero glowing default button, light-weight headings, and Photo Viewer footer.',
      fromGlass: 'Caption controls fused into one continuous glass pill, clear glass switch/slider/tab lenses, and crisp concentric nesting.',
      typography: 'Segoe UI Variable with airy light-weight (300) instruction headings.'
    },
    sources: { xp: 0, aero: 62, glass: 38 },
    accent: '#126b79',
    swatches: ['#126b79', '#0e7490', '#1d4ed8', '#4338ca', '#0f766e'],
    tuning: {
      lightAngle: 125, gloss: 72, rim: 80, shadow: 18,
      shellOpacity: 54, blur: 14, surfaceOpacity: 100, tint: 35,
      bend: 10, zoom: 12, spring: 40,
      windowRadius: 12, controlRadius: 5, frameWidth: 7, controlHeight: 36, spacing: 14
    },
    capabilities: {
      headerStyle: 'aero',
      glassBottomBar: true,
      groupedFieldsets: false,
      iconStyle: 'glossy'
    }
  },
  {
    id: 'hillside',
    name: 'Hillside',
    author: 'core',
    family: 'tri-blend',
    tagline: 'Cobalt title bars, warm ivory panels, and a segmented green progress bar.',
    description: 'Windows XP Luna cobalt shoulders, cream toolbar, pale Default button with blue inner rim, segmented green progress, Liquid Glass lenses, and a full midnight-cobalt dark mode.',
    preview: {
      light: 'linear-gradient(180deg, #2764c4 0%, #5899fb 36%, #ece9d8 37%, #ffffff 100%)',
      dark: 'linear-gradient(180deg, #122b58 0%, #244f94 36%, #232a36 37%, #151b26 100%)'
    },
    rationale: {
      thesis: 'Preserves XP Luna’s unmistakable color-coded hierarchy and soft-plastic tactility, introduces a full twilight dark palette, and layers Liquid Glass onto modern segmented controls and photo lenses.',
      fromXP: 'Rounded cobalt top shoulders with tight bottom corners, cream toolbar strip (slate in dark mode), pale Default/Enter button with blue inner rim, warm amber hover, and green segmented progress.',
      fromAero: 'Subtle glassy sheen on caption buttons, circular transport orbs, and polished surface depth.',
      fromGlass: 'Sliding frosted tab lens, lens slider thumb, and press-origin specular light.',
      typography: 'Bold Trebuchet MS captions over crisp Tahoma / Verdana UI controls.'
    },
    sources: { xp: 75, aero: 5, glass: 20 },
    accent: '#2965be',
    swatches: ['#2965be', '#2f7d44', '#637144', '#b55b37', '#5a52a5'],
    tuning: {
      lightAngle: 140, gloss: 54, rim: 64, shadow: 12,
      shellOpacity: 92, blur: 8, surfaceOpacity: 100, tint: 66,
      bend: 6, zoom: 10, spring: 36,
      windowRadius: 10, controlRadius: 4, frameWidth: 4, controlHeight: 32, spacing: 10
    },
    capabilities: {
      headerStyle: 'luna',
      glassBottomBar: false,
      groupedFieldsets: true,
      iconStyle: 'glossy'
    }
  }
]);

window.XPG.registerThemePack('core', [
  {
    id: 'iris',
    name: 'Iris',
    author: 'core',
    family: 'aero-glass',
    tagline: 'Violet glass toolbar & solid gallery',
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
      windowRadius: 17, controlRadius: 10, frameWidth: 4, controlHeight: 36, spacing: 14
    },
    capabilities: {
      captionStyle: 'aero',
      windowControls: true,
      glassFooterStrip: false,
      placesSidebar: false,
      groupedFieldsets: false,
      iconStyle: 'glossy'
    }
  },
  {
    id: 'ledger',
    name: 'Ledger',
    author: 'core',
    family: 'aero-glass',
    tagline: 'Sapphire Aero perimeter & banded register',
    description: 'Windows 7 Photo Viewer sapphire glass with diagonal specular streaks and lower transport strip framing a crisp banded register in both light and dark modes.',
    preview: {
      light: 'linear-gradient(125deg, #245b9e 0%, #5b9ad6 50%, #c8dff3 100%)',
      dark: 'linear-gradient(125deg, #0b1c36 0%, #1d4678 52%, #10243d 100%)'
    },
    rationale: {
      thesis: 'Channels Windows 7 Aero Glass architecture—diagonal specular window borders, glowing caption halo, and lower glass transport strip—paired with Liquid Glass sliding tabs.',
      fromXP: 'None — 0% XP.',
      fromAero: 'Sapphire translucent perimeter, 118° diagonal crystal streak, caption text halo, banded Explorer table, and Photo Viewer lower glass strip with glossy orbs.',
      fromGlass: 'Sliding optical tab lens, press-origin specular highlight, and concentric inner corners.',
      typography: 'Segoe UI humanist sans with crisp tabular numerals and tight structural hierarchy.'
    },
    sources: { xp: 0, aero: 75, glass: 25 },
    accent: '#245b9e',
    swatches: ['#245b9e', '#1a6b8a', '#3955a3', '#236e56', '#7c4a9e'],
    tuning: {
      lightAngle: 118, gloss: 60, rim: 62, shadow: 14,
      shellOpacity: 70, blur: 12, surfaceOpacity: 100, tint: 34,
      bend: 6, zoom: 8, spring: 32,
      windowRadius: 10, controlRadius: 5, frameWidth: 7, controlHeight: 32, spacing: 10
    },
    capabilities: {
      captionStyle: 'aero',
      windowControls: true,
      glassFooterStrip: true,
      placesSidebar: true,
      groupedFieldsets: false,
      iconStyle: 'glossy'
    }
  },
  {
    id: 'glacier-prism',
    name: 'Glacier Prism',
    author: 'core',
    family: 'aero-glass',
    tagline: 'Crystalline Aero streaks & fluid lenses',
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
      windowRadius: 14, controlRadius: 9, frameWidth: 8, controlHeight: 34, spacing: 12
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
    id: 'glacier-hall',
    name: 'Glacier Hall',
    author: 'core',
    family: 'aero-glass',
    tagline: 'Architectural ice frame & fused glass pill',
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
    accent: '#0b6aa8',
    swatches: ['#0b6aa8', '#0e7490', '#1d4ed8', '#4338ca', '#0f766e'],
    tuning: {
      lightAngle: 125, gloss: 72, rim: 80, shadow: 18,
      shellOpacity: 54, blur: 14, surfaceOpacity: 100, tint: 35,
      bend: 10, zoom: 12, spring: 40,
      windowRadius: 14, controlRadius: 6, frameWidth: 9, controlHeight: 32, spacing: 12
    },
    capabilities: {
      captionStyle: 'aero',
      windowControls: true,
      glassFooterStrip: true,
      placesSidebar: true,
      groupedFieldsets: false,
      iconStyle: 'glossy'
    }
  },
  {
    id: 'hillside',
    name: 'Hillside',
    author: 'core',
    family: 'tri-blend',
    tagline: 'Cobalt Luna Explorer + real dark mode',
    description: 'Windows XP Luna cobalt shoulders, red Close, cream toolbar, pale Default button with blue inner rim, segmented green progress, Liquid Glass lenses, and a full midnight-cobalt dark mode.',
    preview: {
      light: 'linear-gradient(180deg, #2764c4 0%, #5899fb 36%, #ece9d8 37%, #ffffff 100%)',
      dark: 'linear-gradient(180deg, #122b58 0%, #244f94 36%, #232a36 37%, #151b26 100%)'
    },
    rationale: {
      thesis: 'Preserves XP Luna’s unmistakable color-coded hierarchy and soft-plastic tactility, introduces a full twilight dark palette, and layers Liquid Glass onto modern segmented controls and photo lenses.',
      fromXP: 'Rounded cobalt top shoulders with tight bottom corners, glossy red Close, cream toolbar strip (slate in dark mode), pale Default/Enter button with blue inner rim, warm amber hover, and green segmented progress.',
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
      captionStyle: 'luna',
      windowControls: true,
      glassFooterStrip: false,
      placesSidebar: true,
      groupedFieldsets: true,
      iconStyle: 'glossy'
    }
  },
  {
    id: 'relay',
    name: 'Relay',
    author: 'core',
    family: 'tri-blend',
    tagline: 'Tactile signal instrument & glass optics',
    description: 'Precision hardware-inspired controls, recessed sage and instrument-green status readouts, lacquered action orbs, and crisp beveled boundaries.',
    preview: {
      light: 'linear-gradient(135deg, #276e57 0%, #689f86 48%, #d9e7d3 100%)',
      dark: 'linear-gradient(135deg, #0b1c15 0%, #164030 52%, #1d5742 100%)'
    },
    rationale: {
      thesis: 'Fuses XP’s tactile physical bevels and high-legibility instrumentation with Aero’s framed perimeter and Liquid Glass’s fluid sliding optics.',
      fromXP: 'Raised physical key-cap bevels, tight mechanical rhythm, and unambiguous selected state markers.',
      fromAero: 'Tinted semi-translucent perimeter frame and reflective glass depth around opaque instrument wells.',
      fromGlass: 'Optical tab lens, glossy lacquered circular controls, and responsive press-point lighting.',
      typography: 'Monospace captions and telemetry paired with crisp sans-serif interface labels.'
    },
    sources: { xp: 35, aero: 35, glass: 30 },
    accent: '#14775f',
    swatches: ['#14775f', '#246b82', '#3f7644', '#a85a32', '#525da8'],
    tuning: {
      lightAngle: 145, gloss: 42, rim: 72, shadow: 14,
      shellOpacity: 64, blur: 12, surfaceOpacity: 98, tint: 52,
      bend: 9, zoom: 10, spring: 42,
      windowRadius: 11, controlRadius: 5, frameWidth: 4, controlHeight: 32, spacing: 9
    },
    capabilities: {
      captionStyle: 'aero',
      windowControls: true,
      glassFooterStrip: false,
      placesSidebar: false,
      groupedFieldsets: true,
      iconStyle: 'dimensional'
    }
  }
]);

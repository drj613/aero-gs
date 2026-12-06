window.XPG.registerThemePack('originals', [
  {
    id: 'orig-iris',
    name: 'Iris',
    author: 'originals',
    family: 'aero-glass',
    tagline: 'Violet glass toolbar & solid gallery',
    description: 'Curated original favorite: floating Liquid Glass toolbars and segmented controls perched above crisp, opaque gallery cards with Aero glossy icon badges.',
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
      lightAngle: 148, gloss: 48, rim: 76, shadow: 18,
      shellOpacity: 48, blur: 20, surfaceOpacity: 100, tint: 24,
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
    id: 'orig-ledger',
    name: 'Ledger',
    author: 'originals',
    family: 'aero-glass',
    tagline: 'Sapphire Aero perimeter & banded register',
    description: 'Curated original favorite: Windows 7 Photo Viewer sapphire glass with diagonal specular streaks and lower transport strip framing a crisp banded register—now with full dark mode.',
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
      shellOpacity: 70, blur: 14, surfaceOpacity: 100, tint: 34,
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
    id: 'orig-hillside',
    name: 'Hillside',
    author: 'originals',
    family: 'tri-blend',
    tagline: 'Cobalt Luna Explorer + true dark mode',
    description: 'Curated original favorite upgraded with a real midnight-cobalt dark mode: rounded XP Luna shoulders, red Close, pale Enter button with blue inner rim, segmented green progress, and Liquid Glass lenses.',
    rationale: {
      thesis: 'Preserves XP Luna’s unmistakable color-coded hierarchy and soft-plastic tactility, introduces a real twilight dark palette, and layers Liquid Glass onto modern segmented controls and photo lenses.',
      fromXP: 'Rounded cobalt top shoulders with tight bottom corners, glossy red Close, cream toolbar strip (slate in dark mode), pale Default/Enter button with blue inner rim, warm amber hover, and green segmented progress.',
      fromAero: 'Subtle glassy sheen on caption buttons, translucent floating glass tabs, and circular transport orbs.',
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
    id: 'orig-relay',
    name: 'Relay',
    author: 'originals',
    family: 'tri-blend',
    tagline: 'Tactile signal instrument & glass optics',
    description: 'Curated original favorite: precision hardware-inspired controls, recessed olive/instrument-green status readouts, lacquered action orbs, and crisp beveled boundaries.',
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
      shellOpacity: 64, blur: 13, surfaceOpacity: 98, tint: 52,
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

/* Opus theme pack — five original design languages.
 * 3 × tri-blend  (Windows XP Luna + Windows 7 Aero + Apple Liquid Glass)
 * 2 × aero-glass (Windows 7 Aero + Apple Liquid Glass, 0% XP)
 * Styling lives in ./themes.css, scoped under [data-theme="opus-…"].
 */
(function () {
  'use strict';
  if (!window.XPG || typeof window.XPG.registerThemePack !== 'function') {
    console.warn('[opus] window.XPG.registerThemePack is unavailable; theme pack not registered.');
    return;
  }

  window.XPG.registerThemePack('opus', [
    /* ───────────────────────── 1. Cobalt Meadow — XP-led tri-blend ───────────────────────── */
    {
      id: 'opus-cobalt-meadow',
      name: 'Cobalt Meadow',
      author: 'opus',
      family: 'tri-blend',
      tagline: 'Luna plastic, poured as resin',
      description:
        'A friendly, XP-led language: a saturated cobalt caption band cast as thick translucent resin, cut by an Aero horizon and lit along its shoulders by a Liquid Glass rim. Cream command paper, white documents and green-means-go stay intact.',
      rationale: {
        thesis:
          'Keep the XP hierarchy — loud caption mass, quiet cream commands, white paper — and change only the material of the plastic. The caption becomes a near-opaque resin: an Aero hard horizon splits its face, a Liquid Glass rim traces the rounded shoulders, and glass appears inside the window only on parts that move (switch thumbs, the tab lens, slider thumbs). Hue keeps its job as meaning instead of turning into decoration, so the blend reads as an evolved Luna rather than a muddy average.',
        fromXP:
          'Rounded upper shoulders with near-square lower corners; bold Trebuchet caption; red Close with a white cross; cream #ECE9D8 command strips over white paper; pale default button with a blue inner keyline; warm amber hover rim; green checkmarks; segmented green progress blocks; #316AC5 solid selection; legend-in-border fieldsets; blue Explorer task pane.',
        fromAero:
          'A hard 50% specular horizon across the caption, buttons and progress blocks; a sharp double edge where the frame meets the content; a soft glow halo under caption buttons on hover.',
        fromGlass:
          'Specular rims that follow --t-light-angle around the caption shoulders; clear capsule lenses for the switch thumb, slider thumb and sliding tab lens; spring-loaded press scaling.',
        typography:
          'Tahoma/Verdana for UI at a 12px floor, bold Trebuchet MS for window captions, Franklin Gothic Medium for display headings. Tracking stays at zero for UI text and tightens slightly (-0.01em) for display.'
      },
      sources: { xp: 50, aero: 22, glass: 28 },
      accent: '#2457c5',
      swatches: ['#2457c5', '#15803d', '#c2410c', '#be123c', '#6d28d9'],
      tuning: {
        lightAngle: 160, gloss: 62, rim: 70, shadow: 20, shellOpacity: 90, blur: 10,
        surfaceOpacity: 100, tint: 70, bend: 6, zoom: 8, spring: 55,
        windowRadius: 12, controlRadius: 5, frameWidth: 4, controlHeight: 32, spacing: 11
      },
      capabilities: {
        captionStyle: 'luna',
        windowControls: true,
        glassFooterStrip: false,
        placesSidebar: true,
        groupedFieldsets: true,
        iconStyle: 'dimensional'
      }
    },

    /* ───────────────────────── 2. Tidewater — Aero-led tri-blend ───────────────────────── */
    {
      id: 'opus-tidewater',
      name: 'Tidewater',
      author: 'opus',
      family: 'tri-blend',
      tagline: 'Aero horizon, Luna semantics',
      description:
        'A sapphire glass perimeter with a hard specular horizon carries the structure. XP lends its color grammar and the pale default button. Liquid Glass reshapes the lower strip as a floating capsule dock.',
      rationale: {
        thesis:
          'Aero gives the architecture: a wide, honest glass perimeter, a crisp double inner edge and a 50% hard-stop highlight on every pressable face. XP gives the semantics that Aero blurred: green progresses, amber warns and marks the hot target, red closes, and the default command is a pale button with a blue keyline rather than a solid blue slab. Liquid Glass changes one structural element, so the window keeps a single dominant material: the Photo-Viewer lower strip detaches into a concentric capsule dock floating inside the frame.',
        fromXP:
          'Amber focus/hover rim on table headings and tabs; the pale default button with blue inner keyline; green checkmarks and green ready badges; a warm sand command strip tone; red Close kept red at rest.',
        fromAero:
          'Sapphire perimeter glass over the backdrop; white glow plate behind caption letters; hard 50% horizon on buttons, caption controls and progress; glossy green progress with a travelling shimmer; banded opaque file rows with a pale-blue outlined selection; diagonal light trails in the wallpaper.',
        fromGlass:
          'Concentric radii (inner = outer − frame); a floating capsule footer dock; a refractive sliding tab lens; a clear lens switch thumb with spring press.',
        typography:
          'Segoe UI with Tahoma and system-ui fallbacks at 12–13px; captions in regular weight with a glow plate; display headings in Segoe UI Semibold with Aero deep-blue main-instruction ink.'
      },
      sources: { xp: 25, aero: 48, glass: 27 },
      accent: '#1f6fb2',
      swatches: ['#1f6fb2', '#0f766e', '#15803d', '#b45309', '#be123c', '#4338ca'],
      tuning: {
        lightAngle: 150, gloss: 70, rim: 75, shadow: 24, shellOpacity: 58, blur: 16,
        surfaceOpacity: 98, tint: 45, bend: 8, zoom: 10, spring: 50,
        windowRadius: 10, controlRadius: 4, frameWidth: 8, controlHeight: 30, spacing: 10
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

    /* ───────────────────────── 3. Opaline — Glass-led tri-blend ───────────────────────── */
    {
      id: 'opus-opaline',
      name: 'Opaline',
      author: 'opus',
      family: 'tri-blend',
      tagline: 'Floating glass, Luna grammar',
      description:
        'A floating, concentric pearl-glass slab with capsule controls. Each capsule carries a crisp Aero horizon seam instead of a diffuse sheen, and XP supplies the color meanings: Luna-red close, keylined default and bead-block progress.',
      rationale: {
        thesis:
          'Liquid Glass sets the geometry: a floating slab, a detached capsule caption, capsule controls and lens indicators, all with concentric corners. XP and Aero each fix a known weakness. Aero replaces Apple\'s soft, sometimes ambiguous sheen with one crisp horizontal seam at half height, so every capsule reads as a solid pressable object. XP brings back semantic hue so glass never goes monochrome-grey: Close is Luna red, default is keylined, and progress counts in discrete beads. The seam, the hue and the capsule each have a separate job, so the three sources do not blur together.',
        fromXP:
          'Luna-red Close capsule with a white cross; the pale default button with a blue inner keyline; discrete-step progress reinterpreted as glass beads; legend-in-border fieldsets (legend rendered as a small glass pill); green check glyphs.',
        fromAero:
          'A hard specular seam at 50% on every capsule; a soft white glow behind the caption title; a glossy horizon on the primary button and slider fill.',
        fromGlass:
          'A floating window with a deep, soft shadow; a detached capsule caption inset concentrically; capsule buttons; sliding lens tabs; clear lens thumbs that widen under press; a specular rim that tracks --t-light-angle; pearl ambient-tinted glass.',
        typography:
          'system-ui / SF Pro Text / Segoe UI for UI at 13px; SF Pro Display semibold for headings with -0.02em tracking; caption title in Trebuchet MS bold as a small nod to Luna.'
      },
      sources: { xp: 18, aero: 24, glass: 58 },
      accent: '#5b4fd6',
      swatches: ['#5b4fd6', '#0e7490', '#be123c', '#15803d', '#b45309', '#a21caf'],
      tuning: {
        lightAngle: 120, gloss: 48, rim: 85, shadow: 28, shellOpacity: 42, blur: 26,
        surfaceOpacity: 95, tint: 18, bend: 14, zoom: 18, spring: 78,
        windowRadius: 24, controlRadius: 14, frameWidth: 6, controlHeight: 36, spacing: 14
      },
      capabilities: {
        captionStyle: 'capsule',
        windowControls: true,
        glassFooterStrip: false,
        placesSidebar: false,
        groupedFieldsets: true,
        iconStyle: 'glossy'
      }
    },

    /* ───────────────────────── 4. Glacier Hall — Aero-led aero-glass ───────────────────────── */
    {
      id: 'opus-glacier-hall',
      name: 'Glacier Hall',
      author: 'opus',
      family: 'aero-glass',
      tagline: 'Architectural glass, refractive pills',
      description:
        'Ice-clear Aero architecture: a wide glass perimeter with hard diagonal specular streaks and a Photo-Viewer lower strip. Liquid Glass appears only where something moves: a fused caption-button pill, the tab lens and the slider thumb.',
      rationale: {
        thesis:
          'Aero and Liquid Glass share one premise: glass belongs to the frame and the controls, and paper belongs to the content. Glacier Hall builds on that shared premise. Aero owns the static architecture: a wide perimeter, a double inner edge, hard diagonal specular streaks and a lower glass strip. Liquid Glass owns motion and grouping: caption controls fuse into one pill, and the tab lens, switch thumb and slider thumb refract. The radii are concentric, so the hard architecture and the soft optics share centers.',
        fromXP: 'None — 0% XP.',
        fromAero:
          'A wide tinted perimeter that shows the backdrop; hard diagonal specular streaks that follow --t-light-angle; a double dark/white inner edge; caption glow; a 50% hard-stop horizon on buttons and progress; a glass lower strip in the Photo Viewer manner; banded opaque rows with an outlined pale-blue selection.',
        fromGlass:
          'Caption controls fused into one continuous glass pill; concentric inner radii; refractive lens tabs and thumbs; a capsule progress fill with a glowing leading edge; spring press feedback.',
        typography:
          'Segoe UI Variable / Segoe UI / system-ui. UI at 13px regular; display in Segoe UI Light-weight (300) at larger sizes, a calm Aero main-instruction voice; tracking -0.01em for display.'
      },
      sources: { xp: 0, aero: 62, glass: 38 },
      accent: '#0b6aa8',
      swatches: ['#0b6aa8', '#0e7490', '#1d4ed8', '#4338ca', '#0f766e'],
      tuning: {
        lightAngle: 125, gloss: 72, rim: 80, shadow: 26, shellOpacity: 52, blur: 20,
        surfaceOpacity: 100, tint: 35, bend: 10, zoom: 12, spring: 40,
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

    /* ───────────────────────── 5. Aurora Lens — Glass-led aero-glass ───────────────────────── */
    {
      id: 'opus-aurora-lens',
      name: 'Aurora Lens',
      author: 'opus',
      family: 'aero-glass',
      tagline: 'Floating lenses, Aero light trails',
      description:
        'Liquid Glass leads with floating capsule chrome, concentric corners, adaptive tint and lens controls. Aero adds light: a glow behind the caption, a faint hard horizon in each capsule, and swept light trails that also run around the window rim.',
      rationale: {
        thesis:
          'In this theme the two sources split the work between form and light. Liquid Glass supplies form: floating slabs, capsules, concentric insets, lens indicators and springy contact. Aero supplies light: a caption glow, a hard horizon kept faint so it reads as an engraved seam rather than a 2009 gloss, and the swept light trails of the Windows 7 wallpaper, which also appear as a conic specular rim around the window. The rim follows the Material Lab light angle. The light is crisp and the forms are soft, so the result is luminous without looking muddy.',
        fromXP: 'None — 0% XP.',
        fromAero:
          'A white glow plate behind caption letters; a faint hard horizon inside capsules; swept diagonal light trails in the wallpaper; a hover halo that glows from beneath; a translucent tinted perimeter.',
        fromGlass:
          'Floating capsule chrome; concentric radii; a conic specular rim tracking --t-light-angle; a minimal caption with clustered glass dot controls; a floating dock footer; a lens tab bar; stretchy lens thumbs; adaptive tint drawn from --t-accent.',
        typography:
          '-apple-system / SF Pro / Inter / Segoe UI Variable. UI at 13px; headings semibold (600) with -0.022em tracking, left-aligned in the 2025 manner; captions at 13px medium.'
      },
      sources: { xp: 0, aero: 32, glass: 68 },
      accent: '#7c3aed',
      swatches: ['#7c3aed', '#0e7490', '#be185d', '#2563eb', '#0f766e'],
      tuning: {
        lightAngle: 205, gloss: 40, rim: 90, shadow: 30, shellOpacity: 34, blur: 32,
        surfaceOpacity: 93, tint: 24, bend: 16, zoom: 22, spring: 85,
        windowRadius: 28, controlRadius: 20, frameWidth: 5, controlHeight: 38, spacing: 15
      },
      capabilities: {
        captionStyle: 'minimal',
        windowControls: true,
        glassFooterStrip: true,
        placesSidebar: false,
        groupedFieldsets: false,
        iconStyle: 'monochrome'
      }
    }
  ]);
})();

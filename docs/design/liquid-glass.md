# Apple Liquid Glass

Watch the sidebar in Apple's 2025 demonstration of the Apple TV app on iPad. The artwork continues behind the list of destinations. Its colors reach the sidebar, yet the list has a distinct edge and stays in place as the viewer browses. That relationship explains Apple's use of Liquid Glass in apps. Glass identifies the controls through which someone acts on the content. The film artwork supplies both the subject of the screen and some of the light by which the controls are visible. [Apple's June 2025 announcement and demonstrations](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/)

Apple introduced the design for iOS 26, iPadOS 26, macOS Tahoe 26, watchOS 26 and tvOS 26. Its designers cite earlier work including the real-time blur of iOS 7 and the depth of visionOS. The 2025 change couples the optics to the behavior of an object. A button can refract the view underneath, flex under a finger and expand into a menu whose material appears thicker than the button's. [Meet Liquid Glass, introduction and dynamics](https://developer.apple.com/videos/play/wwdc2025/219/)

## Reading the material

| Cue | Where to look in Apple's demonstration |
| --- | --- |
| Refraction and scattering | Follow a background contour through a curved edge. Its displacement describes the lens. The loss of fine detail behind the face describes scattering. Opening a toolbar menu strengthens both effects as the control grows. [Meet Liquid Glass, adaptivity](https://developer.apple.com/videos/play/wwdc2025/219/?time=360) |
| Specular highlight | On locking or unlocking the phone, a highlight travels around the silhouette. The curved edge remains intelligible as the light moves. Some surfaces also respond to device motion. [Meet Liquid Glass, principles](https://developer.apple.com/videos/play/wwdc2025/219/?time=631) |
| Shadow | Compare a control above a plain field with the same control above lettering. Its shadow gains strength over the letters, where the eye could otherwise lose the boundary. [Meet Liquid Glass, principles](https://developer.apple.com/videos/play/wwdc2025/219/?time=631) |
| Ambient color | A sidebar picks up nearby hues even in its shadow. Directly transmitted detail and nearby color supply different clues about the sidebar's position. [Meet Liquid Glass, adaptivity](https://developer.apple.com/videos/play/wwdc2025/219/?time=360) |

### The edge of a moving lens

Bilal Abdullah Gürşen’s *Liquid Glass UI* is an independent web interpretation. Its slider makes several optical cues easy to tell apart. Hold the thumb where the colored fill meets the empty track. **Refraction** shifts that boundary inside the thumb. **Magnification** changes the apparent size of the detail beneath it. **Dispersion** produces a narrow fringe of color where light and dark meet. The **rim light** follows the outline of the thumb as it moves across both halves of the track. The library exposes separate settings for these effects. [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs) · [Slider and optical controls](https://liquidglass.onemorethink.dev/docs/slider)

The backdrop determines which of those cues the eye can read. A straight line crossing the lens makes even a small displacement visible. Over a uniform field, the same displacement moves one patch of color onto an identical patch. The silhouette, highlight and shadow then carry the shape. This explains the web library’s choice of *clear* for detailed backdrops and *tinted* for buttons on plain panels. Those names describe the library’s two button treatments. Apple calls its material variants *Regular* and *Clear* and treats tint as a separate choice. [Web material examples](https://liquidglass.onemorethink.dev/docs/button) · [Backdrop examples](https://liquidglass.onemorethink.dev/docs/layout) · [Apple’s material variants][materials]

## The boundary with scrolling content

Apple's material guidance reserves glass for navigation and controls in apps. A table belongs to the content layer even when tapping a row opens another view. Ordinary system materials can distinguish areas within that layer. Within a glass control, fills and vibrant foregrounds can distinguish its parts while preserving one outer silhouette. The shared outer edge is what makes several labels read as parts of one control. [Human Interface Guidelines, materials](https://developer.apple.com/design/human-interface-guidelines/materials) · [Meet Liquid Glass, principles](https://developer.apple.com/videos/play/wwdc2025/219/?time=631)

Watch the lettering as a page scrolls beneath a floating toolbar. Two things change at different boundaries. The glass adapts inside the control's outline. Across the scroll edge, the page detail gradually dissolves into the background, protecting even a title in the gap between buttons. Dark content can trigger dimming there. Apple's default *soft* edge makes the transition gradual. A *hard* edge covers the height of a toolbar and pinned accessory uniformly, so column headings retain a steady backing while new rows pass underneath. Apple's guidance calls for one edge effect per view, with aligned heights across adjacent panes. [Meet Liquid Glass, scroll edges](https://developer.apple.com/videos/play/wwdc2025/219/?time=360) · [Get to know the new design system, structure](https://developer.apple.com/videos/play/wwdc2025/356/?time=376)

A sidebar poses a different problem. Extending a hero photograph behind an inset sidebar fills the width of a window while keeping the subject centered in the detail area. A horizontally scrolling row can pass under the same sidebar as the user browses. In the first case the extra image area preserves the composition. In the second, a disappearing item shows where the row continues. Labels and controls stay out of the extended image. [Apple's sidebar and background extension examples](https://developer.apple.com/videos/play/wwdc2025/356/?time=376)

## Regular, Clear and tint

| Regular over a beach | Regular over a night sky | Clear over brick |
| --- | --- | --- |
| ![The lens takes on the sand and sky colors. A branch becomes a diffuse shadow.](https://developer.apple.com/tutorials/images/com.apple.HIG/materials-ios-liquid-glass-over-light@2x.png) | ![The same material darkens to the sky. The rim catches light and the individual stars disappear inside it.](https://developer.apple.com/tutorials/images/com.apple.HIG/materials-ios-liquid-glass-over-dark@2x.png) | ![The mortar lines remain visible through the lens, changing direction near its edge.](https://developer.apple.com/tutorials/images/com.apple.HIG/materials-ios-liquid-glass-clear@2x.png) |

The first two samples use the same variant. On the beach, the dark branch loses its outline inside the circle. Against the night sky, even the bright points of individual stars disappear. In the third sample, the eye can still follow one brick into the lens. Apple uses these illustrations to show how much recognizable detail survives behind a control. [Apple's material samples][materials]

**Regular** is Apple's general-purpose glass. It suppresses distracting detail and adjusts contrast as the background changes. A navigation bar can pass over text, artwork and blank space in one gesture. A menu has a different demand on the same material because its own labels must remain readable across a larger area. [Human Interface Guidelines, materials][materials]

**Clear** preserves more of the image behind a control and offers less automatic contrast protection. Apple describes three conditions for using it together. The background contains rich media, dimming that media is acceptable, and the foreground controls are bright and bold. For example, a white playback symbol can remain legible over dimmed footage while the viewer follows the action through the control. Over bright media, Apple suggests placing a dark layer at 35% opacity behind the glass. Dark footage can already supply enough contrast, and standard AVKit playback controls provide their own dimming. Apple advises against mixing Regular and Clear in the same group. [Human Interface Guidelines, materials][materials] · [Meet Liquid Glass, choosing a variant](https://developer.apple.com/videos/play/wwdc2025/219/?time=830)

**Tint** gives a control a meaningful color. It can mark a primary action such as Done. The displayed hue responds to the underlying content, so a tinted button need not have a uniform face. Ambient color carries different information. A sidebar that picks up red from a film poster has acquired no destructive action or selected state. [Human Interface Guidelines, color][color] · [Apple's toolbar examples][structure]

## Corners, groups and component families

A fixed shape retains its corner radius. A horizontal capsule has semicircular ends. A concentric shape derives its corner from its container and inset. Consider Apple's artwork inside a rounded card. Following the gap around the corner reveals whether the two curves share a center. With equal padding the inner radius decreases by that padding, leaving the border as even on the bend as on the straight. Apple also allows optical offsets where mathematical centering would look unbalanced. [Get to know the new design system, shape](https://developer.apple.com/videos/play/wwdc2025/356/?time=126)

| Component | How to read its form and behavior |
| --- | --- |
| Toolbar buttons | A continuous outline associates commands by purpose and frequency. A gap can carry as much meaning as a fill. Apple's example separates the word Select from the Share symbol because enclosing them together suggests a single labeled button. Done stands apart as the primary action. [Apple's toolbar examples][structure] |
| Tabs and search | Tabs identify persistent destinations. On iPhone a bar can contract while the user scrolls and expand on the return scroll. Search can occupy a dedicated tab. A playback accessory can travel with the bar across destinations because playback continues across them. [Apple's navigation demonstrations][launch] · [WWDC25, structure][structure] |
| Switches and sliders | The thumb can acquire glass during manipulation. With a slider, the transparent lens lets the user see the value beneath the moving thumb. The position still indicates the value after the touch ends. [Meet Liquid Glass, dynamics](https://developer.apple.com/videos/play/wwdc2025/219/?time=89) |
| Menus and action sheets | A menu opens at its button and grows a deeper shadow as it expands. An action sheet can emerge from the action that invoked it. Following the origin explains which command the newly visible choices belong to. [Apple's menu demonstration](https://developer.apple.com/videos/play/wwdc2025/219/?time=89) · [Apple's action sheet example][structure] |
| Sheets | Dimming the underlying view marks an interruption of the main task. A sheet used alongside the content can rely on material separation alone. In Apple's drag demonstration the sheet grows more opaque as it rises and takes more of the user's attention. [WWDC25, structure][structure] |
| App icons | Home Screen and Dock icons have layered artwork with highlights and alternate appearances. The icon still identifies one app across light, dark, tinted and clear treatments. Those appearance choices belong to personalizing the system and are distinct from choosing a glass variant for a toolbar. [Apple's icon and Dock examples][launch] |

## Type, symbols and emphasis

The everyday typeface belongs to the existing Apple system. SF Pro uses size-specific letterforms and tracking. Apple Watch uses SF Compact, whose straighter sides leave space between letters on its small screen. On iPhone and iPad, semantic text styles let the user’s chosen reading size affect labels and content together. At the default **Large** Dynamic Type setting, Body uses 17 pt type on a 22 pt line. Caption 1 uses 12 pt on a 16 pt line. At **AX1**, the first accessibility size, Body grows to 28 pt on 34 pt and Caption 1 to 22 pt on 28 pt. Both styles use Regular weight by default and Semibold for emphasis. Apple lists 11 pt as its general minimum recommendation for iOS and iPadOS. [Apple's typeface specimens](https://developer.apple.com/fonts/) · [Typography specifications by device and size](https://developer.apple.com/design/human-interface-guidelines/typography)

Apple's 2025 alert and onboarding examples use heavier, left-aligned headings. The heading and the first line of explanatory text now share a starting edge. The Lock Screen clock is a special typographic treatment. The glass numerals resize to fit the photograph, and its subject can overlap the time. The alert establishes a reading order. The clock preserves the composition of one picture. [WWDC25, design language](https://developer.apple.com/videos/play/wwdc2025/356/?time=126) · [Apple's Lock Screen example][launch]

On glass, text and symbols generally use a monochrome foreground whose lightness adapts to the backdrop. A group of ordinary commands can therefore retain equal visual weight as the bar moves. Accent belongs where one command needs prominence. The separated blue checkmark for Done on iOS and iPadOS and the prominent text button on macOS express the same role with different labels. [Human Interface Guidelines, color][color] · [WWDC25, toolbar groupings][structure]

The rendering modes of SF Symbols predate Liquid Glass. Monochrome treats a glyph as one shape. Hierarchical rendering gives its annotated parts different emphasis within one hue, so a badge can stand out from its base symbol. Palette assigns chosen colors to layers. Multicolor uses colors defined for the symbol. These distinctions concern meaning *within* a glyph. Tinting a whole button changes its prominence *among* neighboring commands. [What's new in SF Symbols, WWDC21](https://developer.apple.com/videos/play/wwdc2021/10097/) · [Human Interface Guidelines, color][color]

## App icon artwork

Apple's 2025 Photos icon retains the colored petals around a center. Each petal is a broad shape with enough room to see its edge and its overlap with the next petal. In Podcasts, the person stands on a separate layer in front of the concentric rings. In both examples, the system can light the edges and cast one layer's shadow onto another. This accounts for the depth even when the drawings face straight toward the viewer. The Mac and iPhone artwork sits inside a rounded-rectangle mask. The Watch mask is circular, so a corner detail has a different amount of room on the two devices. [Apple's icon grids and layered artwork](https://developer.apple.com/videos/play/wwdc2025/220/)

The Podcasts appearance sheet shows the same figure and rings in default, dark, clear, and tinted treatments. In the clear appearance the wallpaper contributes to the icon’s face. In the tinted appearance hue is shared across neighboring apps, which makes the differences between their silhouettes particularly important. The system draws these app identifiers separately from the single-color command symbols inside the apps. [Apple's Podcasts appearance sheet][adopt]

## Interaction over time

Selection records a choice, such as the current tab. UIKit highlights a control when a touch enters its bounds and clears the highlight on release or when the touch moves outside. Apple shows light spreading from the fingertip and the glass briefly flexing. Focus identifies the target for subsequent input, especially visibly on Apple TV. Disabled means the action is unavailable. These are established control states and can coexist. The glow of a press alone says nothing about whether a choice persists after release. UIKit defines the states independently of their rendering. [UIKit control states](https://developer.apple.com/documentation/uikit/uicontrol/state-swift.struct) · [UIKit touch highlighting](https://developer.apple.com/documentation/uikit/uicontrol/state-swift.struct/highlighted) · [Meet Liquid Glass, feedback](https://developer.apple.com/videos/play/wwdc2025/219/?time=631) · [Apple's platform adoption guidance][adopt]

Apple's Landmarks example shows one button dividing into a group of earned badges. On dismissal the shapes merge back into the button. Watch the space between them. At first the eye can follow one changing outline, then each badge has an edge of its own. Sharing a sampling area lets neighboring shapes draw their light from the same surroundings. Associating each badge with its counterpart lets the return motion lead back to the original control. [Landmarks, displaying custom activity badges](https://developer.apple.com/documentation/swiftui/landmarks-displaying-custom-activity-badges) · [Build a SwiftUI app with the new design](https://developer.apple.com/videos/play/wwdc2025/323/)

Gürşen’s web examples show how the material changes between rest, contact and release. Each leaves a different sign of what happened once movement stops.

| Web specimen | During the interaction | What persists |
| --- | --- | --- |
| Slider | The small frosted thumb widens and clears under the finger. The fill is visible through it, and a fast drag stretches the thumb along its path. | On release, the thumb returns to its resting shape at the chosen value. With reduced motion it follows the input without springing. [Slider](https://liquidglass.onemorethink.dev/docs/slider) |
| Segmented control | As the selection lens crosses a word, the covered part of each letter takes the selected color. The boundary moves across the letters with the lens. | The final highlight identifies the chosen segment. An arrow key moves selection immediately, so repeated keystrokes stay in step with the indicator. [Tabs](https://liquidglass.onemorethink.dev/docs/tabs) |
| Select | A press lights the button at the point of contact. The list grows from it, briefly joined by a narrowing neck of glass. A keyboard opening starts the light at the center. | Once the neck separates, the list has its own edge and shadow. The relationship to the button was visible during opening and can be followed back on dismissal. [Select](https://liquidglass.onemorethink.dev/docs/select) |

## Platform and appearance differences

- **iPhone.** The contracting tab bar gives space back to a narrow page while retaining access to navigation. Near a rounded screen edge, Apple illustrates a capsule with room around it. [Apple's iOS demonstration][launch] · [WWDC25, geometry](https://developer.apple.com/videos/play/wwdc2025/356/?time=126)
- **iPad and Mac.** An inset sidebar follows the window corner, and glass recedes when a window loses focus. On Mac, mini, small and medium controls retain rounded rectangles for dense inspectors. Large and extra-large controls can take capsule shapes where there is room for emphasis. [Meet Liquid Glass, window focus](https://developer.apple.com/videos/play/wwdc2025/219/?time=631) · [WWDC25, macOS control sizes](https://developer.apple.com/videos/play/wwdc2025/356/?time=126)
- **Apple Watch.** The Photos face uses glass numerals so more of the photograph remains visible through the time. The same release brings the material to the Smart Stack, Control Center and in-app navigation on a wrist-sized display. [Apple's watchOS 26 examples](https://www.apple.com/newsroom/2025/06/watchos-26-delivers-more-personalized-ways-to-stay-active-and-connected/)
- **Apple TV.** Moving focus with the remote brings the glass treatment to eligible focused controls. That change identifies the next target before the viewer activates it. Apple specifies second-generation Apple TV 4K and later for Liquid Glass. [Human Interface Guidelines, materials][materials] · [Apple's platform adoption guidance][adopt]

Dark appearance, local contrast and accessibility settings affect different parts of the result. A small Regular bar can switch to light labels over a dark image even within a light interface. Larger menus and sidebars maintain a steadier appearance while adapting their material to protect longer runs of text. This difference is easiest to see when scrolling one image past both a small control and a sidebar. [Human Interface Guidelines, color][color] · [Meet Liquid Glass, material behavior](https://developer.apple.com/videos/play/wwdc2025/219/?time=894)

The web library’s Card demonstrates how the boundary itself can change in dark mode. On a light page, the cast shadow defines the card’s edge. In version 2.3.5, the dark treatment uses a white rim at 45% opacity, about 1 CSS px wide, with a faint dark line at its outer edge. The card’s face stays frosted in both appearances. This treatment belongs to the web specimen. Apple’s placement guidance reserves Liquid Glass for the functional layer above app content. [Light and dark Card specimens](https://liquidglass.onemorethink.dev/docs/card) · [Apple’s material placement guidance][materials]

In iOS 26.1, Apple added a **Clear** or **Tinted** choice to the device’s display settings. Tinted increases glass opacity across apps and Lock Screen notifications. This is a user preference across the interface. A designer’s tint on a single Done button identifies a particular action within it. [Apple’s iOS 26.1 release notes](https://support.apple.com/en-us/123075)

In Apple's accessibility demonstration, **Reduce Transparency** makes glass frostier and conceals more background detail. **Increase Contrast** produces predominantly light or dark controls with a contrasting border, so the edge remains visible without relying on refraction. **Reduce Motion** tones down dynamic effects and disables the elastic response. These are system adaptations to the same control. They preserve its location and function while changing the cues by which a person perceives it. [Meet Liquid Glass, accessibility demonstration](https://developer.apple.com/videos/play/wwdc2025/219/?time=1086)

## Gallery decisions

### Take

Give Iris solid collection cards so the title, metadata, and thumbnail stay readable together. Put glass on the toolbar and the grid/list segmented control. Over a photograph, the Open button can act as a small lens while the caption sits on a backed panel. [Apple’s material placement guidance][materials]

Keep a visible focus outline as the keyboard moves between controls. Keep the chosen segment marked after release and end the press highlight when contact ends. With reduced motion, move the indicator directly to its destination. With reduced transparency, give the control a solid face and a contrasting edge. [Gallery lens styles](../../src/styles/components/lens.css)

### Avoid

Keep glass out of table rows and card bodies. Stacking a glass toolbar button on a second glass pane makes its edge harder to distinguish. Give grouped commands one glass backing and use a fill or symbol to identify the active command. [Meet Liquid Glass, material placement](https://developer.apple.com/videos/play/wwdc2025/219/?time=785)

### Tokens

These are CSS choices for the gallery. The Iris values are starting settings for an adjustable preset.

| Use | Gallery value |
| --- | --- |
| Iris type | `system-ui, sans-serif`. Set a project floor of 12 CSS px for labels, badges, and metadata. |
| Iris accent | Violet `#675bdc` for selection and primary actions. |
| Iris backing | 100% content backing for solid cards. The preset starts its backdrop blur control at 18 px. |
| Iris spacing | 20 px content inset and 16 px between items. |
| Iris shape | 17 px window radius and 9 px button radius. |
| Keyboard focus | Specimen buttons use a 3 px outline with a 2 px offset. Put the outline inside the edge when a clipped row would hide it. |

[Gallery preset values](../../src/scripts/themes/new-directions.js) · [Specimen focus styles](../../src/styles/components/specimens.css) · [Iris typography and row outlines](../../src/styles/themes/cabinet.css)

[materials]: https://developer.apple.com/design/human-interface-guidelines/materials
[color]: https://developer.apple.com/design/human-interface-guidelines/color
[structure]: https://developer.apple.com/videos/play/wwdc2025/356/?time=376
[launch]: https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/
[adopt]: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass

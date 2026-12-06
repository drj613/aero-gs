# Windows 7 Aero

In Windows 7, a window can take its color from the desktop while its contents keep their own light and color. Microsoft's **Waterfall – Windows Photo Viewer** shows the boundary particularly clearly. Foliage is visible through the caption and lower frame. At the inside edge of the frame, that green stops abruptly. The water is blue, the rocks are black, and the sky stays white right up to the border. [Photo Viewer specimen](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/win-window-frames-image3.png)

## Glass, frame and content

![Waterfall in Windows Photo Viewer, with green foliage visible through the perimeter and transport strip](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/win-window-frames-image3.png)

In the specimen, fine leaf detail softens behind the frame. Broad patches of light and dark survive. A pale line follows the rounded outside corner and a shadow falls on the wallpaper beyond it. The inside edge forms a second, sharper boundary around the photograph. The caption letters, their pale surrounding glow and the Minimize, Maximize and red Close buttons sit in front of the softened color. The dark command bar has its own glossy face. Below the photograph, the glass widens into a strip carrying a blue slideshow button between Previous and Next. Its rim and the transport symbols remain sharp even where a leaf shows through. [Microsoft's window frame examples](https://learn.microsoft.com/en-us/windows/win32/uxguide/win-window-frames)

The Desktop Window Manager (DWM) composites window surfaces into the desktop image. The standard frame occupies the nonclient area. Applications can extend the frame into the client area, as Photo Viewer does at the bottom. Glass combines blurred scenery behind the window, a configurable color blend and surface highlights. Moving the window changes what lies behind it. The user's glass color and opacity setting affect the result, so the green in the photograph example is particular to that desktop. Inactive frames subdue the caption controls. A maximized Windows 7 Aero window retains its glass tint, a visible difference from Vista's dark maximized frame. [DWM overview](https://learn.microsoft.com/en-us/windows/win32/dwm/dwm-overview) · [Glass color and opaque blend](https://learn.microsoft.com/en-us/windows/win32/api/dwmapi/nf-dwmapi-dwmgetcolorizationcolor) · [Microsoft's Windows Aero white paper](https://download.microsoft.com/download/8/6/2/862977E5-8D21-4A1C-8DC9-C2289244C14C/Creating%20Next-Generation%20User%20Experience%20with%20Windows%20Aero%2C%20WPF%20and%20Silverlight%20on%20Windows%20Embedded%20Standard%207.pdf)

## Taskbar, Start and Explorer

On the shipping desktop, the four-color Windows flag sits in a blue field. A white glow breaks through the flag and fine light trails sweep up from the lower left. Menus, icons and thumbnails have much sharper edges than this background. When a thumbnail opens, it becomes the most detailed object in that part of the screen. Changing the wallpaper changes the backdrop that shows through the taskbar as well as the empty desktop. [Microsoft's illustrated guide, final desktop on page 14](https://download.microsoft.com/download/F/8/9/F899F094-BE7E-4909-96E7-9BE56E23B9FF/091013-win-7-uc-xp-win-7.pdf#page=14) · [Windows team's design account](https://blogs.windows.com/windowsexperience/2009/12/06/how-we-designed-the-default-background-in-windows-7/)

The Start orb anchors the left end of the default horizontal taskbar. Pinned and running programs share one ordered row of large icons. A running program has a bounded button face, and grouped windows show stacked edges. Hover adds a colored light drawn from the program icon. The notification area at the right holds small status symbols, an overflow control and the clock. A narrow Show desktop target occupies the far edge. The Start menu opens above the orb. Its light left column contains programs, All Programs and a search field. The darker right column holds the user's folders, Computer, Control Panel and the power controls. A program's Jump List can occupy the right column. [Taskbar anatomy](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/winenv-taskbar-image1.png) · [Windows 7 Step by Step, chapter 1](https://download.microsoft.com/download/9/a/3/9a36304d-cb64-427e-a184-4ed1bb556712/win7_sbs_earlycontent_ch1.pdf) · [Microsoft's taskbar design account](https://blogs.windows.com/windowsexperience/2008/11/23/the-new-windows-taskbar-in-windows-7/)

![Sample Pictures and a copy operation grouped above the Explorer taskbar button](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/winenv-taskbar-image11.png)

In Microsoft's **Sample Pictures** example, a single folder button opens a panel with two titled previews. The left preview contains Explorer's navigation pane and a grid of picture thumbnails. The right contains a copy dialog with its own progress bar and Cancel button. A lighter rectangle surrounds that preview. These miniatures distinguish two windows which share the same taskbar icon. Pausing on a thumbnail reveals its window at desktop size through Peek. Right-clicking the program button opens a Jump List with labeled groups of destinations and tasks. Pinned documents remain available as the recent list changes. A taskbar button can also display a progress fill behind its icon or carry a small status overlay at its lower right. [Preview specimen](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/winenv-taskbar-image11.png) · [Taskbar states and Jump Lists](https://learn.microsoft.com/en-us/windows/win32/uxguide/winenv-taskbar)

Explorer separates location, command and content. Back and Forward sit beside an address field with clickable path segments. The search box at the upper right searches the current location. The command row below begins with Organize and changes with the selection. The left navigation tree shows destinations such as Favorites, Libraries and Computer. A library can display files from several folders in one view. In Details view, the file name and small icon occupy the first column, followed by properties under sortable headings. In a picture folder, a larger view replaces those dense rows with image previews and names beneath. An optional preview pane opens on the right, and the details pane along the bottom describes the selection. [Microsoft's Explorer demonstration, pre-release build](https://blogs.windows.com/windowsexperience/2008/10/28/notes-on-the-windows-7-demo-from-todays-pdc-keynote/) · [Illustrated list-view modes](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-list-views)

## Menus and dialogs

An Explorer context menu opens next to the object. In the **Desktop** tree example, the selected tree item keeps its light outline behind the menu. Inside the menu, a narrow left gutter reserves space for symbols. **Collapse** appears in bold as the default command. The pointer rests on its pale blue highlighted row. Explore and Open follow, then a horizontal separator and Properties. In longer menus, shortcuts align at the right, arrows open submenus, and checks mark options that remain on after the menu closes. Alt exposes keyboard access keys, arrow keys move through commands and Escape dismisses a menu level. [Explorer context menu specimen](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/cmd-menus-image6.png) · [Menu structure and behavior](https://learn.microsoft.com/en-us/windows/win32/uxguide/cmd-menus)

![Customer Experience Improvement Program dialog with a blue question, radio choices and separate command area](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/win-dialog-box-image2.png)

In the **Customer Experience Improvement Program** dialog, the caption identifies the feature. The larger blue question below it carries the decision. Its supporting paragraph, underlined information link and radio labels share a left alignment beside the icon. A dot records the first radio choice. Below a horizontal rule, a gray command area places a shield-bearing, grayed OK beside a blue-outlined Cancel. The dot, muted command and blue border convey three separate facts about the same dialog. Other task dialogs offer command links, each with a leading arrow, an action and optional explanatory line. A modal dialog holds its owner's input until dismissed. A modeless dialog permits movement between both windows. [Dialog anatomy and variants](https://learn.microsoft.com/en-us/windows/win32/uxguide/win-dialog-box)

The Aero wizard uses the top of the window for navigation. A Back arrow sits near the title, while Next or a task-specific action sits at the lower right. An instruction at the top of each page states what the person can do there. In a wizard that starts with a choice, a command link can both select a path and open the next page. This is how the first screen can begin the task immediately. [Microsoft’s wizard page examples](https://learn.microsoft.com/en-us/windows/win32/uxguide/win-wizards)

## Controls and interaction states

| Family | Appearance and behavior in the standard visual style |
| --- | --- |
| Command buttons | A centered verb sits on a lightly graded face with a fine border. Hover adds blue to the face and edge. Pressing deepens the shading. A disabled command has subdued text and edges. A split button has separate action and arrow regions. A menu button opens its list across the whole face. [Button specimens](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-command-buttons) |
| Text and numeric fields | A shallow rectangular border encloses a light edit surface. Focus brings the caret into the field. A selected run of text has its own highlight. A numeric spinner places stacked up and down arrows against the value's right edge. [Text boxes](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-text-boxes) · [Spin controls](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-spin-controls) |
| Drop-downs and combo boxes | A down arrow opens a list beneath the displayed value. A closed list exposes the current choice. An editable combo box also accepts typed input in its text portion. [Drop-down and combo box specimens](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-drop) |
| Check boxes and radio buttons | A square holds a check for an independent option or a filled mixed-state mark for differing values in a selection. A radio button's circular dot identifies one choice in a group. The adjacent label activates either control. [Windows control illustrations](https://learn.microsoft.com/en-us/windows/win32/uxguide/controls) |
| Lists and trees | Explorer frames a selected item with a pale blue fill and outline. Hover gives a lighter transient cue. Moving the pointer away leaves the selection in place. Column headers control sorting. In a tree, indents show parentage and disclosure arrows expand branches independently of selecting a row. [List-view specimens](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-list-views) · [Tree views](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-tree-views) |
| Tabs, sliders and progress bars | A selected tab meets the page surface along its bottom edge. A slider exposes a movable thumb on a track, sometimes with ticks. A determinate progress bar fills a recessed track as work completes. A moving marquee indicates ongoing work of unknown length. Green indicates ordinary progress. Yellow marks a pause or impeded progress. Red marks a blockage the user can fix. [Control illustrations](https://learn.microsoft.com/en-us/windows/win32/uxguide/controls) · [Progress bars](https://learn.microsoft.com/en-us/windows/win32/uxguide/progress-bars) |

Keyboard focus identifies the recipient of the next keystroke. Depending on the control it appears as a dotted rectangle around a label, a highlighted border or a caret. Tab and Shift+Tab move between control groups. Arrow keys move within a radio group. A dialog's default command has a prominent border and responds to Enter. Tabbing to another command button makes that button the default while it has focus. Space activates a focused button or toggles a focused check box. Selection can persist in a list while focus moves to a command elsewhere in the window. [Keyboard interaction](https://learn.microsoft.com/en-us/windows/win32/uxguide/inter-keyboard) · [Default command buttons](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-command-buttons)

## Published typography, color and dimensions

Windows 7 uses Segoe UI, a humanist sans serif optimized for ClearType. Microsoft's theme table gives these defaults for Vista and Windows 7. The title, secondary instruction and body all use black. A dialog question stands out through its larger size and deeper blue, while a link changes color on hover. Windows applications use the user's theme colors and their matching backgrounds. [Font roles and default values](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-fonts#fonts-and-colors) · [System color roles](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-color)

| Segoe UI role | Size | Default text color |
| --- | ---: | --- |
| Window caption, secondary instruction, body | 9 pt | Black `#000000` |
| Main instruction | 12 pt | Deep blue `#003399` |
| List group header | 11 pt | Deep blue `#003399` |
| Link | 9 pt | Blue `#0066CC`, changing to `#3399FF` on hover |
| Disabled text | 9 pt | Dark gray `#323232` |

Win32 converts horizontal dialog units (DLUs) using one quarter of the dialog's horizontal base unit and vertical DLUs using one eighth of its vertical base unit. For a dialog template that specifies a font, those base units come from the font's average character width and height. The table gives Microsoft's recommended sizes and spacing for 9 pt Segoe UI at 96 dpi. A different dialog font or display scale changes the pixel measurements. [Win32 dialog-unit conversion](https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-mapdialogrect#remarks) · [Recommended sizing and spacing](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-layout#recommended-sizing-and-spacing)

| Element or interval | Dialog units | Relative pixels |
| --- | ---: | ---: |
| Standard command button, width × height | 50 × 14 | 75 × 23 |
| Single-line text box, height | 14 | 23 |
| Label to associated control | 3 | 5 |
| Related controls or adjacent buttons | 4 | 7 |
| Unrelated controls or dialog margin | 7 | 11 |

## Icon grammar

Windows 7 retains the Aero icon vocabulary introduced with Vista. A large equipment icon has a low bird's-eye view with two vanishing points. The light falls from above, slightly forward and left. Highlights describe the material, and the shadow grounds the object. Flat sheets face the viewer. At 16 × 16 pixels and below, even a solid object turns face-on and loses small details. Toolbar glyphs face forward at every size. Microsoft's paired monitor illustrations show how the viewpoint changes while the silhouette still identifies the same object. [Perspective and lighting diagrams](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-icons) · [Monitor at two sizes](https://learn.microsoft.com/en-us/windows/win32/uxguide/images/vis-icons-image9.png)

The published Aero application and Control Panel icon set has 16, 32, 48 and 256 pixel square images. The toolbar set has 16, 24 and 32 pixel images. File thumbnails can show the document itself. A shortcut arrow occupies the lower left of an object icon, whereas a taskbar status overlay occupies the lower right of a program button. The base picture still identifies the object. Stock warning triangles, error crosses and elevation shields carry specific meanings across applications. [Icon sizes and overlays](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-icons) · [Taskbar overlay examples](https://learn.microsoft.com/en-us/windows/win32/uxguide/winenv-taskbar) · [Standard icons](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-std-icons)

## Window movement, accessibility and theme variants

Snap previews a window's destination as the user drags its caption to an edge. Releasing at a side tiles it across half the screen, and releasing at the top maximizes it. Shaking a caption minimizes the other windows. Repeating the gesture restores them. Keyboard equivalents include Windows+Left or Right for side placement and Windows+Home for minimizing or restoring the other windows. [Microsoft's Aero gesture illustrations](https://download.microsoft.com/download/8/6/2/862977E5-8D21-4A1C-8DC9-C2289244C14C/Creating%20Next-Generation%20User%20Experience%20with%20Windows%20Aero%2C%20WPF%20and%20Silverlight%20on%20Windows%20Embedded%20Standard%207.pdf) · [Windows 7 desktop experience](https://learn.microsoft.com/en-us/windows/win32/win7devguide/the-desktop-experience)

At the far right of the taskbar, hovering over Show desktop leaves window outlines above the wallpaper. Move the pointer off the strip and the windows fill in again. Clicking the strip leaves the desktop available for work. Microsoft uses 200 ms or less as an example of a brief, perceptible wait when reordering taskbar buttons. Its performance guidance recommends transitions under 200 ms where practical and 100 ms for frequent operations. These are design recommendations. The example supplies no measured duration for Peek. [Windows 7 taskbar extensions](https://learn.microsoft.com/en-us/windows/win32/shell/taskbar-extensions) · [Timing and responsiveness](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-animations)

Personalization can change the wallpaper, glass tint and transparency. Choosing a dark glass color darkens the perimeter while ordinary document and dialog interiors keep their light backgrounds. In Windows 7 Basic the opaque blue-gray frame has a distinct arrangement of caption buttons. Classic uses the older, solid system frame and beveled controls. Windows 7 High Contrast themes use the Classic drawing model and the user's chosen colors for windows, text, buttons and selection. DWM-dependent thumbnail previews disappear when desktop composition is off. Users can enlarge text and adjust display scaling, navigate by keyboard and turn off unnecessary animation in Ease of Access. The selected radio dot, keyboard focus cue and default button border remain distinct roles across these appearances. [Microsoft theme file examples](https://learn.microsoft.com/en-us/windows/win32/controls/themesfileformat-overview) · [High Contrast themes on Windows 7](https://learn.microsoft.com/en-us/windows/win32/controls/supporting-high-contrast-themes) · [DWM compatibility history](https://learn.microsoft.com/en-us/windows/compatibility/desktop-window-manager-is-always-on) · [Windows animation preferences](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-animations)

## Take

Carry the Photo Viewer glass around the perimeter and into the lower control strip. Use a sapphire tint and a pale glow behind the caption letters. In Explorer, stack the address bar, commands and column headings above a banded file list. Keep the list on opaque light paper even when the shell turns dark.

## Avoid

Keep wallpaper and caption glow out of the file rows. Make row banding faint enough that the selected row, with its blue fill and outline, is easy to find.

## Tokens

These are proposed prototype values. The Windows 7 defaults and native measurements appear above.

| Prototype role | Value |
| --- | --- |
| Perimeter and lower strip | Sapphire tint `rgb(36 91 158 / 70%)` over the backdrop |
| Caption | Dark ink `#102840` with a white halo behind the letters |
| Explorer paper and alternate row | Opaque `#F6FAFE` and `#EDF3F9` in both shell appearances |
| UI type | `"Segoe UI", "Source Sans 3", system-ui, sans-serif` |
| Minimum UI text | 12 CSS px by project policy, including captions and list metadata |

# Windows XP Luna

On the original Blue desktop, the two easiest things to find are at opposite scales. The green Start button occupies the end of an entire blue taskbar. The red Close button occupies one small square in the corner of a blue window. Both interrupt a larger band of color exactly where the pointer has to land. Inside the window the colors quiet down. The file names in Explorer sit on white, and ordinary commands sit on cream. [Taskbar and window specimens][controls]

This reference follows the Blue, Olive Green, and Silver schemes that shipped with Windows XP. The illustrated sources are Microsoft's 2001 *Windows XP Visual Guidelines*, preserved in the Retrospace archive. Measurements below come from the guide or the Win32 dialog documentation. Descriptions of light, depth, and emphasis are readings of the pictured controls. [Original scheme illustrations][views] · [Design philosophy][philosophy]

## Welcome screen and desktop

On a home PC with the Welcome screen enabled, signing in begins with a picture and a name. The Windows logo occupies one side of a blue field and the available accounts form a column on the other. Choosing an account brings any password entry to that tile. The same account picture appears again at the top of Start. This gives the user a visual answer to “whose desktop is this?” in both places. A domain-joined PC uses a different logon experience. [Microsoft's Welcome and Start illustrations][views]

The default wallpaper, Charles O’Rear’s *Bliss*, puts a green hill under a blue sky with white clouds. Against that photograph, Start repeats the green and the taskbar repeats the blue. The important distinction is visible where a window overlaps the hill. The photograph disappears at the frame’s edge, and the caption keeps its own blue shading wherever the window moves. The desktop and the shell share colors while each has its own source of light. [Microsoft's account of the default wallpaper](https://www.microsoft.com/en-us/copilot/blog/2021/07/08/get-nostalgic-with-new-microsoft-teams-backgrounds/) · [XP desktop with overlapping windows, slide 37](https://www.microsoft.com/en-us/research/wp-content/uploads/2010/01/Vanka_Design_Mind-Engineering_Mind_RFS_71210.pdf#page=37)

## Start and the taskbar

![Microsoft’s XP Start menu with Kim’s account picture, white program column, blue destinations column, and green Start button][start]

The default taskbar runs across the bottom edge. At the left, a Windows flag and italic white “start” sit on a green face that brightens under the pointer. Across the middle, open windows receive labeled buttons with small application icons. The active button looks pressed into the band. When the bar runs short of space, windows belonging to one application can share a button that opens a list. At the right, a lighter blue field contains notification icons and the clock. Inactive notification icons can collapse behind an arrow. The taskbar starts locked. Unlocking exposes a grip and permits docking at another edge. [Taskbar artwork and orientations][controls] · [Grouped taskbar buttons][grouping]

The Start menu rises directly above its button. In Microsoft's specimen, Kim's account picture and name share one blue header. Below the picture, the white left column starts with Internet and E-mail. Each has a bold role name above a smaller application name. Pinned entries occupy the upper area, frequently used programs appear below, and **All Programs** sits at the foot beside a green arrow. The pale blue right column lists destinations such as My Documents and My Computer, then settings and utilities. Fine rules subdivide each column independently. The footer reunites them into one blue strip containing the session and power commands. [Start menu specimen][start] · [Pinned programs][pin] · [Frequently used programs][freq]

Look at the arrow beside All Programs and the much smaller arrow beside My Recent Documents. Both lead to another menu, but only the former has a broad green face. Its placement just above Start gives the eye a short route into the full program list. Across the menu, the right column gives familiar folders stable positions while the lower portion of the left column changes with use. [Start menu specimen][start] · [How XP chooses frequent programs][freq]

## The Explorer window

![My Computer in Group view. Blue task groups sit to the left of a white field of drives and a scanner, under a cream toolbar.](https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/Content/media/content_media/whn_GroupingView.jpg)

**Frame.** The New Folder illustration shows a folder icon, a bold white title and three compact caption buttons. Minimize and Maximize share the blue of the frame. Close has a red face and a white cross. A bright ridge follows the rounded upper shoulders, with a broad blue band below it and a darker edge around the outside. Down the sides the frame narrows to leave room for content. The lower corners are almost square. A background window uses a paler caption, so the active window can still be picked out where two frames overlap. [Window frame specimen][frame] · [Title bar states][controls]

**Commands and location.** Below the caption, a cream menu strip and toolbar run across the window. Menu words use little space. Back and Forward use directional signs, while commands such as Search carry illustrated objects. A separate Address row identifies the current location in a white field. This stack gives window operations, folder commands, and location a different height and texture before the file area begins. The status bar, when shown, closes the bottom with narrow separators and a resize grip at the far right. [Explorer, toolbar, and status bar illustrations][controls]

**Tasks and files.** In My Music, a narrow left pane collects related actions under headings. The wider white pane holds the files. The guide places a 32 × 32 pixel icon beside the task-box heading. For the bottom right of the file pane, it calls for a 150 × 150 pixel watermark with a blue tint (RGB 71, 94, 148) at about 12% opacity. The same musical subject can therefore identify the task group at a glance and recede behind the files. [My Music and special-folder artwork][folders]

**Views.** Group view inserts labels and horizontal rules among related items. Details view aligns values beneath clickable column headings. Filmstrip view gives one picture most of the space while keeping the thumbnail sequence below it. Moving through that sequence changes the large preview without losing sight of neighboring pictures. These views give the same window very different rhythms for scanning names, comparing attributes, and looking at photographs. [Group and Filmstrip specimens][views] · [Column heading specimen][controls]

## Color, light, and surface

Microsoft describes the shell material as soft plastic. In Blue, the strongest relief appears on parts one can grab or press. The taskbar has a narrow highlight along its upper lip. On a caption button, a pale top edge and darker lower edge surround a flat white sign. The button reads as raised even at the small size of the minus sign. Recessed text fields use a fine outline around an even white interior. The paper-like file pane has almost no modeled light at all. [Design philosophy][philosophy] · [Control illustrations][controls]

| Role in Blue | Where the color appears |
| --- | --- |
| Window and command surfaces | The New Folder specimen shows cream command strips above a white file pane. The menu specification gives white as the background for an open menu. [New Folder specimen][frame] · [Menu colors][menus] |
| Highlighted item | A highlighted menu row pairs `#316AC5` with white lettering. This is a solid fill behind one item. The caption uses several values of blue across the entire window. [Menu colors][menus] |
| Navigation and consequences | Green marks Start and Go. Blue marks neutral operations such as Minimize. Red identifies Close and the power command. Yellow or amber marks Log Off. These assignments belong to the shell's navigation signs. A conventional OK button has a pale face. [Navigation and command specimens][controls] |
| Transient feedback | A command button gains a warm inner rim under the pointer. An orange line marks a hot column heading. After a sort, a gray tint extends down the sorted column into the data. The small warm mark follows the pointer while the gray area records the result. [Control states][controls] |

## Type, spacing, and dialogs

The English-language guide names **Tahoma** as the default and recommends 8, 9, or 11 points. Its help specimen uses 9-point Tahoma. It assigns **10-point bold Trebuchet MS** to window titles and **8-point bold Verdana** to floating palette titles. The Fonts page recommends Franklin Gothic for headings over 14 points and shows a 21-point Franklin Gothic Medium title in Control Panel. The Folders page specifies 14-point Franklin Gothic Medium body text on a soft barrier page. [Font specimens][fonts] · [Soft barrier layout][barrier]

A property sheet puts the setting's name in the caption, then places tabs across the top of a shared page. The selected tab joins the page along its bottom edge. Labels sit beside their fields, and a fine group-box outline breaks around its legend. Related choices share that enclosure. The bottom command row acts on the sheet as a whole. OK accepts and closes, Cancel dismisses pending edits, and Apply commits changes while the sheet stays open. A modal dialog temporarily disables its owner window. [Tab and group-box specimens][controls] · [Property sheets][sheets] · [Win32 dialogs][dialogs]

Setup wizards use another arrangement inherited from Win32. In the Wizard97 layout, the opening and closing pages have room for a tall illustration on the left. Interior pages put a compact illustration in the header above the task. Back and Next keep their positions as the contents change. Finish marks the end of the sequence. This explains why a setup dialog can feel like XP with a single bright picture and several mostly plain pages. [Microsoft’s illustrated wizard layouts](https://learn.microsoft.com/en-us/windows/win32/controls/wizards)

The guide gives **50 × 14 dialog units (DLUs)** and **75 × 23 pixels** as typical dimensions for a command button, with a one-pixel indent at the corner. A DLU measures one quarter of the dialog font’s average character width horizontally and one eighth of its height vertically. Changing the font can therefore change the rendered width and height of the same button template. [Command button dimensions][dimensions] · [Dialog base units][units]

## Controls in use

![Five XP command buttons. The amber hover rim, darker pressed face, muted disabled face, and blue default rim surround the same label.][buttons]

| Family | Appearance and behavior |
| --- | --- |
| Command button | At rest a pale rounded face sits inside a dark outline. Hover adds an amber rim. Pressing darkens the face and changes the relief. The default command has a blue inner edge. Keyboard focus can add a dotted rectangle inside the face. A disabled command has muted lettering and little relief. Default identifies the action associated with Enter, while focus identifies the current keyboard target. [Button state strip][buttons] · [Dialog keyboard behavior][dialogs] |
| Check box and radio button | A square check box can be empty, checked, or mixed. A round radio button uses a central dot for the chosen member of a group. Across normal, hot, pressed, and disabled states the mark still describes the value. Muted text and marks distinguish disabled options, including options already checked. [State matrices][controls] |
| Text and combo boxes | A white edit field has a fine blue-gray perimeter. Read-only text stays dark enough to read, while a disabled field mutes the text. The caret locates insertion and a selection fill identifies a text range. A combo box adds a separate arrow button whose hover and press feedback is confined to the end of the field. Opening it exposes the choices below. [Edit and combo box specimens][controls] |
| Tabs and groups | The selected tab comes forward, with a warm top edge and a continuous surface into the page. Inactive tabs end at the page boundary. A group box has a legend and outline but no selected or pressed state of its own. [Tab and group-box specimens][controls] |
| Scroll, spin, and slider controls | A scrollbar separates end arrows, track, and thumb. Each press has a visible location. Paired spin arrows change a value by steps. A slider puts the value at the thumb's position along a track. The guide illustrates a pointed thumb for horizontal use and a square thumb for vertical use, with distinct hot, pressed, and disabled artwork. [Scroll, spin, and slider state strips][controls] |
| Menus, toolbars, and progress | Menus highlight a whole row and mute unavailable commands. Toolbar icons gain saturation on hover. A determinate progress indicator adds green blocks inside an outlined track, so progress remains visible after each change. [Menu, toolbar, and progress specimens][controls] |

## Icons and movement

XP object icons suggest small solid things viewed from above and slightly to one side. A folder shows its thickness, a monitor its casing, and a sheet of paper its folded edge. Highlights generally face upper left. Shadows and partially transparent edge pixels keep the silhouette readable against different backgrounds. Straight-on views suit small, familiar signs. Microsoft recommends **48 × 48, 32 × 32, and 16 × 16 pixel** images in an icon file. At 16 × 16, the guide suggests dropping secondary objects to keep the silhouette readable. It identifies a fourth size, 24 × 24, on the right side of Start. Toolbars use 24 × 24 or 16 × 16 artwork. A 32-bit icon combines 24-bit color with an 8-bit alpha channel. The guide also recommends 8-bit and 4-bit color variants with one-bit transparency. [Icon sizes and color depths][icons] · [Toolbar sizes][toolbars]

The guide treats a file-operation animation as a sequence of illustrations. A sheet moving between folders gives the transfer a direction, while the progress control below can report how much work has finished. At the scale of an ordinary command, a changed edge or brighter icon provides immediate feedback with much less movement. Sound could also carry a system event. Windows' SoundSentry provided a visual signal when a supported application produced sound. [AVI creation][icons] · [Progress specimen][controls] · [Built-in accessibility features][accesswin]

## Variants and historical limits

Microsoft's three scheme illustrations stack an inactive window, an active window, and a message box above the taskbar. Blue draws a strong boundary between the caption and cream controls. Olive Green replaces that boundary with moss and khaki tones. Silver gives the caption a cool metallic sheen, with stronger changes in value across the band. In each specimen the nested frames lead inward to a single OK button. The inactive caption is visibly paler than the active one behind the message box. Windows identifies the schemes internally as `NormalColor`, `Homestead`, and `Metallic`, respectively. [Three scheme specimens][views] · [Microsoft theme color names][schemes]

All three original Luna schemes keep ordinary dialog faces and document backgrounds light. XP provided dark backgrounds through other appearances, including High Contrast Black. Windows Classic and the Classic Start menu were also available. Magnifier and Narrator shipped with XP. Keyboard traversal and access keys gave dialog controls a route independent of the pointer. Microsoft's XP accessibility test plan treated changes of theme, resolution, and Start menu, along with High Contrast and assistive access to individual dialogs, as separate tests. On the default desktop, small type, fine focus outlines, and low-contrast disabled labels are particularly evident in the control specimens. [XP assistive technology test plan][access] · [Control specimens][controls] · [Dialog keyboard behavior][dialogs]

The actual desktop could contain several generations of controls at once. XP applications requested version 6 of the common controls through a manifest to participate in visual styles. Custom-drawn controls required application support. A familiar blue window frame could therefore enclose an application whose buttons and fields retained the older appearance. [Microsoft's November 2001 account of XP shell features][shell]

## Take

For the app, keep the document light even in dark-shell modes. A cream command strip and a light reading pane keep the boundary between controls and content visible. Keep Close red, with a white cross that identifies the action by shape. [Explorer frame][frame]

## Avoid

A solid blue default button would look like a selected item. Give the default command a pale face and a blue inner keyline. Keep a separate keyboard-focus indicator so users can see which control has focus when the default command is elsewhere. [Command button states][buttons] · [Menu highlight][menus]

## Tokens

| App role | Project choice |
| --- | --- |
| Interface text | Tahoma, with Verdana and then sans-serif as fallbacks. The project sets a 12 CSS px minimum for text. |
| Window caption | Bold Trebuchet MS, falling back to the interface text stack. |
| Prototype headings | Herbarium uses Franklin Gothic Medium with Arial Narrow and Tahoma fallbacks. Spindle deliberately uses Georgia for its print-gallery headings, a contemporary addition to the three-source mix. |
| Selection | `#316AC5` background with `#FFFFFF` text, taken from the Blue scheme’s menu highlight. [Menu colors][menus] |
| Command strip and document | `#ECE9D8` is the project’s cream. Use white or a light document background inside the frame. |

[controls]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/controls.htm
[views]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/whatsnew.htm
[menus]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/controls.htm#menus
[dimensions]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/controls.htm#commandButtons
[toolbars]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/controls.htm#toolbars
[icons]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/icons.htm
[philosophy]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/philosophy.htm
[fonts]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/fonts.htm
[folders]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/folders.htm#specialFolders
[barrier]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/folders.htm#softBarrier
[buttons]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/Content/media/content_media/ctb_CommandButtons.jpg
[frame]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/Content/media/content_media/ctb_winFrame.jpg
[start]: https://www.retrospace.net/download/WebApplications/WindowsXPDesignGuidelines/Content/media/content_media/whn_startmenu.jpg
[schemes]: https://learn.microsoft.com/en-us/dotnet/api/microsoft.windows.themes.themecolor
[dialogs]: https://learn.microsoft.com/en-us/windows/win32/dlgbox/about-dialog-boxes
[sheets]: https://learn.microsoft.com/en-us/windows/win32/controls/property-sheets
[units]: https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-getdialogbaseunits
[accesswin]: https://learn.microsoft.com/en-us/windows/win32/winauto/built-in-accessibility-features
[access]: https://learn.microsoft.com/en-us/previous-versions/windows/desktop/dnacc/testing-assistive-technology-for-compatibility-with-microsoft-windows-xp
[shell]: https://learn.microsoft.com/en-us/archive/msdn-magazine/2001/november/new-graphical-interface-enhance-your-programs-with-new-windows-xp-shell-features
[grouping]: https://devblogs.microsoft.com/oldnewthing/20040430-00/?p=39563
[pin]: https://devblogs.microsoft.com/oldnewthing/20030903-00/?p=42673
[freq]: https://devblogs.microsoft.com/oldnewthing/20070611-00/?p=26483

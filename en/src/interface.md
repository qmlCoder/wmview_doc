# Interface

The program window consists of four parts: **title bar, file list, canvas, and function bar**.

When the window is wider than it is tall, they are arranged horizontally; when the window narrows (e.g. a phone in portrait), the layout switches automatically to portrait: canvas on top, function bar at the bottom.

## Title bar

- Left: program icon, version number
- Menus
  - **File**: import file, open directory, recent directories (up to 20 remembered)
  - **Tools**: export supported information (after selecting `log/out` files, export coordinates, energies, frequencies)
  - **Help**: program documentation, check for updates
- Center: name of the currently displayed molecule (also the window drag area)
- Right: minimize, maximize, close

## File list

Left column, manages the molecule files in the current folder.

- Top is the current folder path; click it to open it with the system file manager
- `Current file (selected/total)` is followed by two buttons: refresh directory, file list settings
- Each file name is a list item; click it to display that molecule in the scene
  - **Dark green**: currently displayed molecule
  - **Light green**: multi-selected (hold `shift` and click to add or remove from the selection; enable `Show selected molecules` in settings to display them together)
  - Right-click: rename, delete
- Bottom: select all, clear selection, next
- Supported file types: `fch fchk gjf log out mol sdf xyz molden mwfn dmi dmo inp cub`; you can filter them in [Program settings](./settings.md)

There are three ways to import files: drag a file onto the window, use the `File / Import File` menu, or run `wmview <file or directory>` from the command line (the installer adds it to the PATH and to the context menu).

## Canvas

The middle area, with a toolbar above and a log panel below.

### Toolbar

From left to right:

- <img class="icon" src="/icons/文件夹.png"> Show / collapse the file list on the left
- Atom selection: select all, clear selection, box selection
- Atom labels: index, element symbol, index + symbol, hidden
- Show / hide: atoms, bonds, hydrogen atoms
- Camera: perspective camera, orthographic camera
- Export: scene image (png; resolution is set in `Scene / Settings`), 3D model (glb / gltf / obj)
- Settings (shortcut `ctrl+,`), program documentation

> When there are many icons, scroll the toolbar horizontally with the mouse wheel.

### Mouse operations

- Left-drag to rotate, wheel to zoom
- Click an atom to select it; double-click empty space to clear the selection
- Right-click empty space for the menu:

| Group | Feature |
| --- | --- |
| Atom selection | Clear selection, select all, group selection (after selecting an atom, select its whole group), expand selection (select an atom and its neighbors) |
| Bond type | Mesh, line, delete (set after selecting two atoms) |
| Add object | Dashed line (connects the selected atoms) |
| Camera anchor | Move to atom (center on the selected atom), move to origin |
| Camera view | Front view along the X, Y, Z axes |
| Reset operations | Reset atom colors, clear arrows / labels / isosurfaces / coordinate systems, clear all |

## Log panel

Below the canvas; drag the divider to adjust its height. Three tabs:

- **Output**: text results of wavefunction analyses
- **Log**: program runtime logs
- **Script**: script results (code, return value, errors)

## Status bar

At the very bottom of the log panel, shows information about the selected atoms in real time:

| Selected atoms | Shown |
| --- | --- |
| 0 | Number of atoms, molecular center |
| 1 | Coordinates |
| 2 | Bond length, bond direction |
| 3 | Bond angle, normal vector of the plane through the three points |
| 4 | Dihedral angle |

## Function bar

Right column: a vertical strip of icon tabs. Click to expand the corresponding panel; click the current icon again to collapse it. The width is draggable.

From top to bottom:

- **Info**: file information
- **Scene**: scene settings and object management
- **Model**: molecular modeling
- **Script**: script editing and API reference
- **Analysis**: wavefunction analysis
- **Plugin**: plugin marketplace and development guide
- **Chat**: AI assistant

<style>
img.icon {
    display: inline-block;
    height: 1.2em;
    width: auto;
    vertical-align: middle;
    margin: 0 0.1em;
  }
</style>

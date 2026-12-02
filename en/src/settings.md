# Program settings

Click the <img class="icon" src="/icons/设置.png"> icon in the toolbar or press `ctrl+,` to open it. The left side of the panel lists the settings categories:

| Category | Contents |
| --- | --- |
| Basic settings | Language, clear storage, fix canvas, interface zoom |
| File list | Which file types to show, group by type, whether to show selected molecules |
| Wavefunction analysis | Arrow display, auto reset, isosurface colors, default spatial function parameters |

> Scene, lighting, atom colors, and atom / bond styles live in the **`Scene` panel of the function bar** (see below), because you need to see the effect while adjusting them.

## Basic settings

- **Language**: Chinese / English; some parts take effect after a restart
- **Clear storage**: clears locally saved preferences (such as recent directories)
- **Fix canvas**: resets the canvas size when the 3D view is stretched
- **Interface zoom**: scales the whole interface, range 0.5 ~ 2

## File list

- **File types**: check the extensions to show in the file list
- **Group by type**: sort files by extension
- **Show selected molecules**: when enabled, other multi-selected molecules are also displayed in the scene (the current molecule is always shown)

## Wavefunction analysis

- **Show only the largest arrow**: for directional calculations, show only the arrow with the largest value
- **Auto reset**: clear the previous results before each calculation; when disabled, results from multiple runs are overlaid
- **Isosurface colors**: colors for negative, zero, and positive values
- **Spatial functions**: default isovalue, molecular boundary, and grid step for each spatial function

## Scene settings (Scene panel / Settings)

- **Scene settings**: scene color, fog intensity, shadows, depth-of-field toggle and distance, axes, grid planes, image resolution
- **Lighting settings**: intensity of ambient light, camera light, and directional light; horizontal / vertical angles of the directional light
- **Atom colors**: change the default color of each element (the default palette follows GaussView)
- **Style settings**:
  - Style: default / cartoon (one-click switch of outlines, emissive, bond colors, etc.)
  - Atoms: outline, emissive intensity, metalness, roughness, wireframe
  - Bonds: color, emissive intensity, metalness, roughness, wireframe

<style>
img.icon {
    display: inline-block;
    height: 1.2em;
    width: auto;
    vertical-align: middle;
    margin: 0 0.1em;
  }
</style>

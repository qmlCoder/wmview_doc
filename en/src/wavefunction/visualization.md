# Visualization

Calculation results are just data; the program automatically annotates them in the scene:

| Method | Applicable results |
| --- | --- |
| **Atom color** | Scalars on atoms, mapped to colors by value |
| **Text label** | Scalars on atoms or bonds, showing the value directly |
| **Arrow** | Directional results; the arrow starts at the atom and its length is the value (showing only the largest arrow can be enabled in settings) |
| **Coordinate system** | Local coordinate systems, π directions, etc. |
| **Scatter points** | Critical points from topological analysis |
| **Isosurface** | Isosurfaces of spatial functions, the main representation of spatial properties |
| **Isosurface coloring** | Evaluate another function on the isosurface and color it |

All annotations are ordinary scene objects: you can adjust or delete them individually in `Scene / Objects`, or clear them by type from the canvas right-click menu.

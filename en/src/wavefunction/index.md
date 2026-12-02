# Wavefunction analysis

Wavefunction analysis predicts molecular properties. The `Analysis` panel is split into three parts by property type:

| Tab | Contents |
| --- | --- |
| Atomic properties | Electron population, atomic reactivity, geometric information |
| Bond properties | Various bond orders, bond lengths |
| Spatial properties | Spatial functions, isosurfaces, isosurface coloring, topological analysis |

Calculations are based on the `rswfn` project (Python interface: `pywfn`).

> The file must contain molecular orbital coefficients (e.g. `fch/fchk`, `molden`, `mwfn`). If coefficients are missing, a notice at the top of the panel says the analysis is unavailable.

## How to use

1. Select a molecule in the file list (for the Fukui function, hold `shift` to multi-select the N, N+1, and N-1 molecules in this order: current molecule, N+1, N-1)
2. In `Parameters`, choose the charge type, bond order type, orbital, etc.
3. Select the atoms to calculate (leave empty to calculate all atoms)
4. Click the button for the desired function; the results appear in the `Output` tab of the log panel and are annotated in the scene at the same time

See [Visualization](./visualization.md) for how results are displayed.

# Molecular modeling

The `Model` panel builds and adjusts molecular structures. It has three tabs: `Model`, `Export`, and `Scan`. If there is no molecule, click `New molecule` first.

## Model

### Adding and deleting atoms

Select a fragment from the list at the bottom, then click empty space in the scene (adds a standalone atom / group) or an atom (attaches to that atom):

- **Element Fragment**: periodic table; selecting an element adds a single atom
- **Ring Fragment**: common ring fragments (benzene, pyridine, etc.)
- The radio options at the top, `Add H atom` and `Delete atom`, use the same click-based interaction

You can also select atoms first and add a dashed line from the canvas right-click menu, or use `Add Bq at ring center` to place a dummy atom (Bq) at a ring center (commonly used to define the ring-axis direction).

### Structure adjustment

After selecting atoms, adjust with the sliders and preview in real time:

| Selected atoms | Adjustable |
| --- | --- |
| 2 | Bond length |
| 3 | Bond angle (centered on the 2nd atom) |
| 4 | Dihedral angle |

### Other operations

- **Centroid to origin**: move the molecular centroid to the coordinate origin
- **Undo**: revert the last step (shortcut `ctrl+z`)
- **Add bonds**: re-detect and generate all chemical bonds (requires two selected atoms first); bonds are usually added automatically when atoms are added, but you can rebuild them if detection is off
- **Align molecules**: align the current molecule with another molecule; select the same number of atoms in each molecule first
- **Atom selection**: select all, clear selection, group selection

### Shortcuts

Active while the Model panel is expanded:

- `Delete`: delete the selected atoms
- `ctrl+z`: undo
- `ctrl` + mouse drag / wheel / arrow keys: rotate the selected atoms
- `shift` + mouse drag / wheel / arrow keys: translate the selected atoms

## Export

- **GJF**: fill in `chk`, `job` (e.g. `opt freq b3lyp/6-31g`), charge, and spin multiplicity, then save
- **XYZ**: export an xyz file directly

## Scan

Perform a rigid scan on the molecule and generate a series of gjf files:

- Select 2 / 3 / 4 atoms for bond length, bond angle, and dihedral scans respectively
- Set `gjf job`, scan step, number of steps, and whether to include the initial structure
- Optionally scan group 1, group 2, or both (for intermolecular scans)

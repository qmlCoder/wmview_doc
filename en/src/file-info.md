# File information

View basic information about the current molecular file in the `Info` panel, without opening the file or reading the raw text.

The file types currently supported by the info panel are listed below (other types can only display structures in the scene).

## Common

All types provide **atom information**:

- `Atoms`: element symbols and Cartesian coordinates (Bohr)
- `Atoms(Ang)`: element symbols and Cartesian coordinates (Å)
- `Copy text`: copy the coordinates of the current tab

## Cub

- Value range (minimum, maximum)
- Orbital index (a cub file may store multiple functions)
- Grid origin, grid size, grid step
- Isovalue: enter a value directly and click `Plot orbital` to generate an isosurface

## Gjf

- Job
- Charge and spin multiplicity
- Atom information

## Log

- Job information
- Energy information (including frequency results; a notice is shown when no frequency calculation is present)
- Atom information

## Fch

- Atom information

## Mfn

- Charge and spin multiplicity
- α/β electron counts
- Atom information

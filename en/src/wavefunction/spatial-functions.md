# Spatial functions

Spatial functions are functions $f(x,y,z)$ taking a value at every point in 3D space, most commonly molecular orbitals and electron density.

## Operations

| Feature | Description |
| --- | --- |
| Isosurface extraction | Generate an isosurface from the current spatial function |
| Isosurface coloring | Color an existing isosurface with another spatial function (negative–zero–positive maps to blue–gray–red) |
| Plane coloring | Color the `Helper plane` with the current spatial function to inspect a slice in real time |
| Topological analysis | Find saddle points of the electron density (points with zero gradient), i.e. AIM analysis |

Isosurface extraction algorithms: `mc` (Marching Cubes), `mt` (Marching Tetrahedra), `sn` (Surface Nets).

## Parameters

- **Molecular orbital**: orbital occupations; can compute π electron counts for each orbital
- **Isosurface**: isovalue, grid step (smaller is finer and slower), extraction algorithm
- **Atomic orbitals**: inspect the atomic orbital composition of the molecule
- **Helper plane**: show / hide the plane, whether it follows the camera, translate along the camera direction, plane size and resolution
- **Helper box**: bounds the isosurface computation region; enter `center x,center y,center z,size x,size y,size z` directly

## Supported spatial functions

| Function | Description |
| --- | --- |
| Molecular orbital | Wavefunction of a single orbital |
| Molecular electron density | Density of all electrons $\rho(r)=\sum_\mu\sum_\nu D_{\mu\nu}\phi_\mu(r)\phi_\nu(r)$ |
| Orbital electron density | Electron density contributed by a single orbital |
| Free electron density | Sum of the independent electron densities of all atoms (can serve as a reference for deformation density) |
| π electron density (pocv / mocv) | Electron density containing only the π component |
| Electron Laplacian | $\nabla^2\rho$, used to analyze shell structure |
| Deformation electron density | Difference between molecular density and free-atom density |
| Fukui function | Fukui function of the electron density; requires `shift` multi-selecting the N+1 and N-1 molecules in the file list |
| Electrostatic potential | Electrostatic potential produced by electrons and nuclei together, often used for molecular surface electrostatic potential |
| Kinetic energy density | Spatial distribution of electron kinetic energy |
| Lagrangian / Hamiltonian kinetic energy density | Two forms of kinetic energy density, the basis of ELF and LOL |
| RDG | Reduced density gradient, used for weak interaction analysis |
| IRI | Interaction region indicator, similar to RDG but clearer |
| sign(λ₂)ρ | Weights the density by the sign of the second eigenvalue of the electron density Hessian, distinguishing interaction types |
| ELF | Electron localization function, reflecting electron pairing and shell structure |
| LOL | Localized orbital locator, highlighting bonding and lone-pair regions |
| Electron information entropy | Information entropy of the electron distribution |
| Active electrons | Distribution of electrons participating in reactions |
| Electron curvature | Curvature features of the electron density |

Common formulas:

$$
\text{RDG}(r)=\frac{1}{2(3\pi^2)^{1/3}}\frac{|\nabla\rho(r)|}{\rho(r)^{4/3}},
\qquad
\text{ELF}(r)=\frac{1}{1+[D(r)/D_0(r)]^2},
\qquad
\text{LOL}(r)=\frac{\tau(r)}{1+\tau(r)}
$$

**Color meaning of sign(λ₂)ρ**:

| sign(λ₂)ρ | Color | Interaction |
| --- | --- | --- |
| Negative | Blue → cyan | Strong attraction (hydrogen bond, halogen bond, ion–dipole) |
| Near 0 | Green | Weak attraction / dispersion (van der Waals, π–π stacking) |
| Positive | Yellow → red | Repulsion (steric hindrance, nucleus–nucleus repulsion) |

> A common combination for weak interaction analysis: extract an isosurface with RDG or IRI first, then color it with sign(λ₂)ρ.

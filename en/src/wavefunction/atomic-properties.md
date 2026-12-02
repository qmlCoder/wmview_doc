# Atomic properties

## Parameters

- **Atomic charge type**: Mulliken, Löwdin, Hirshfeld
- **N+1 / N-1 electron molecules**: the two molecules required by the Fukui function; filled in automatically after multi-selecting with `shift` in the file list (the current molecule is N)
- **Fukui function type**: `f-`, `f+`, `f0`, `df`
- **Coefficient transformation**: POCV, MOCV, used for π electrons and reactivity vectors
- **Specify direction**: enter a direction manually; selecting two atoms fills in their unit vector automatically

## Electron population

| Feature | Description |
| --- | --- |
| Electron population | Atomic charges |
| Spin population | α and β electron counts and their difference |
| Orbital electron population | Electron count contributed by a specified molecular orbital |
| π electrons (pocv / mocv) | π electron population; pocv also draws each atom's π direction |
| Directional electron count | Electron count along each possible reaction direction, taking the maximum |

> Electrons are not attached to atoms, and there are multiple ways to partition the electrons in space among atoms, hence the different charge methods:
>
> - **Mulliken**: overlap electrons split equally; fast, but very basis-set dependent
> - **Löwdin**: Löwdin orthogonalization first, then counting; closer to chemical intuition
> - **Hirshfeld**: partition by the ratio of free-atom to molecular electron density; little basis-set dependence

### π electrons (pocv / mocv)

Based on the POCV method proposed by us: the molecular orbitals are decomposed by direction and then substituted into the charge formula. `pocv` works along each atom's local direction, while `mocv` uses a global molecular orbital transformation; their results differ slightly.

## Atomic reactivity

### Reactivity vectors

Measures an atom's remaining bonding capacity along a given direction (directional free valence).

The program evaluates values along the atom's possible bonding directions (angles ≥ 90° with existing bond axes) and displays them as arrows, labeling the largest one.

- **Reactivity vector**: directions are the possible reaction directions
- **Reactivity vector (bond-axis direction)**: along existing bond axes; the larger the value, the easier the bond breaks
- **Reactivity vector (specified direction)**: uses the `Specify direction` value

When `Specify atom` is on, only the first selected atom is computed, and the other selected atoms participate as its neighbors.

### Fukui function

Measures the nucleophilicity / electrophilicity of atoms. It is the difference in atomic charges between the N, N+1, and N-1 electron molecules (condensed Fukui function):

$$
f^+ = N_{N+1} - N_{N}, \quad f^- = N_{N} - N_{N-1}, \quad f^0 = \frac{f^+ + f^-}{2}
$$

Dual descriptor:

$$
\Delta f = f^+ - f^-
$$

- **π Fukui function**: uses π electron population instead of total electron population
- **Vector Fukui function (regional direction)**: considers only p orbitals along the specified direction; the direction is the probable reaction region inferred by the program
- **Vector Fukui function (specified direction)**: uses the `Specify direction` value

> [!CAUTION]
> The Fukui function and dual descriptor can only compare atoms within the same molecule, not across molecules.

## Others

- **Is linear**: linear atoms are shown in red, non-linear in white
- **Local coordinate system**: show each atom's local coordinate system (red x, green y, blue z)
- **Connectivity**: read the connectivity determined by the backend, making it easy to check that the frontend and backend agree

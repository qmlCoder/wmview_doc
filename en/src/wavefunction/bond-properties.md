# Bond properties

## Parameters

**Bond order type**: Mayer, Wiberg.

$$
\text{Mayer: } I_{a,b}=\sum_{\mu \in a}\sum_{\nu \in b}(DS)_{\mu \nu}(DS)_{\nu \mu}
\qquad
\text{Wiberg: } I_{a,b}=\sum _{\mu \in a}\sum _{\nu \in b}P_{\mu \nu}^2,\quad P=S^{\frac{1}{2}}DS^{\frac{1}{2}}
$$

## Bond order calculations

| Feature | Description |
| --- | --- |
| Basic bond orders | Bond orders of all bonds |
| Orbital bond order | Bond orders of a molecular orbital; positive means bonding, negative antibonding. The orbital comes from `Spatial properties / Molecular orbitals` |
| π bond order (pocv / mocv) | Bond orders computed after processing orbitals with the POCV or MOCV method; only bonds between heavy atoms are counted |
| Ring-axis bond order (pocv / mocv) | Requires two selected atoms; directions perpendicular to that bond axis are considered, and the largest one is labeled |
| Ring-axis π bond order (pocv / mocv) | Bond order considering only the π component along the ring axis; commonly used to judge conjugation and aromaticity |
| Bond order decomposition | Requires two selected atoms; decomposes the bond order into σ, π, δ, and φ parts |

> Ring-axis bond orders and bond order decomposition require two selected atoms; otherwise an error is shown.

## Others

- **Bond length**: bond lengths of all bonds

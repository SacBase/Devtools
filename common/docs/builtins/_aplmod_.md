# `_aplmod_`

Modulo whose result has the sign of the divisor (APL style): `_aplmod_SxS_(-7, 3)` is `2`, `_aplmod_SxS_(7, -3)` is `-2`.

This differs from `_mod_`, which follows C's `%` and takes the sign of `a`. A divisor of `0` returns `a`. With a vector argument it works element-wise; a scalar is combined with every element. Two vectors must have the same length.

### Variants In `prf.def`

- `_aplmod_SxS_`
- `_aplmod_SxV_`
- `_aplmod_VxS_`
- `_aplmod_VxV_`

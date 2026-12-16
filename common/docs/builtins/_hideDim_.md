# `_hideDim_`

Returns `A` unchanged, but hides its dimensionality, shape and value from the type checker (`T[*]`).

The scalar first argument is an identity tag: `_hideDim_SxA_(0, x)` and `_hideDim_SxA_(0, y)` may still be treated as the same value, only different tags (`_hideDim_SxA_(1, y)`) keep them apart.

### Variants In `prf.def`

- `_hideDim_SxA_`

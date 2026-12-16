# `_hideShape_`

Returns `A` unchanged, but hides its shape (and value) from the type checker; only its dimensionality stays known.

The scalar first argument is an identity tag: `_hideShape_SxA_(0, x)` and `_hideShape_SxA_(0, y)` may still be treated as the same value, only different tags (`_hideShape_SxA_(1, y)`) keep them apart.

### Variants In `prf.def`

- `_hideShape_SxA_`

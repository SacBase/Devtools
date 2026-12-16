# `_hideValue_`

Returns `A` unchanged, but hides its value from the type checker, so it is no longer a known constant.

The scalar first argument is an identity tag: `_hideValue_SxA_(0, x)` and `_hideValue_SxA_(0, y)` may still be treated as the same value, only different tags (`_hideValue_SxA_(1, y)`) keep them apart.

### Variants In `prf.def`

- `_hideValue_SxA_`

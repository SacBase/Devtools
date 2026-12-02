# `_mask_`

Element-wise choice: `p ? a : b` for every element.

`_mask_VxVxV_(p, a, b)` takes `a[i]` where `p[i]` is true and `b[i]` elsewhere. A scalar argument stands for that value in every position; the variant letters give the shape classes of `p`, `a` and `b`.

### Variants In `prf.def`

- `_mask_SxSxS_`
- `_mask_SxSxV_`
- `_mask_SxVxS_`
- `_mask_SxVxV_`
- `_mask_VxSxS_`
- `_mask_VxSxV_`
- `_mask_VxVxS_`
- `_mask_VxVxV_`

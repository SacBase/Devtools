# `_simd_sel_`

SIMD selection.

`_simd_sel_SxS_(i, v)` reads element `i` of the SIMD vector `v`. `_simd_sel_VxA_(n, iv, A)` reads `n` consecutive elements of `A` starting at `iv` as one SIMD vector.

**Compiler-internal:** sac2c inserts these when it vectorises code. They work on SIMD vector types that sac2c creates itself; currently only `floatvec` (4 floats).

### Variants In `prf.def`

- `_simd_sel_SxS_`
- `_simd_sel_VxA_`

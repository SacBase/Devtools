# `_simd_modarray_`

SIMD update: `_simd_modarray_(v, i, x)` is the SIMD vector `v` with element `i` set to `x`.

**Compiler-internal:** sac2c inserts these when it vectorises code. They work on SIMD vector types that sac2c creates itself; currently only `floatvec` (4 floats).

### Variants In `prf.def`

- `_simd_modarray_`

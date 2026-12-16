# `_sub_SMxSM_`

SIMD subtraction of two SIMD vectors of length `n`: `_sub_SMxSM_(n, a, b)`.

**Compiler-internal:** sac2c inserts these when it vectorises code. They work on SIMD vector types that sac2c creates itself; currently only `floatvec` (4 floats).

### Variants In `prf.def`

- `_sub_SMxSM_`

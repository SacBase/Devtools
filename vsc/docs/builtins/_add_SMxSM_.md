# `_add_SMxSM_`

SIMD addition of two SIMD vectors of length `n`: `_add_SMxSM_(n, a, b)`.

**Compiler-internal:** sac2c inserts these when it vectorises code. They work on SIMD vector types that sac2c creates itself; currently only `floatvec` (4 floats).

### Variants In `prf.def`

- `_add_SMxSM_`

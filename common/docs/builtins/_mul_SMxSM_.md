# `_mul_SMxSM_`

SIMD multiplication of two SIMD vectors of length `n`: `_mul_SMxSM_(n, a, b)`.

**Compiler-internal:** sac2c inserts these when it vectorises code. They work on SIMD vector types that sac2c creates itself; currently only `floatvec` (4 floats).

### Variants In `prf.def`

- `_mul_SMxSM_`

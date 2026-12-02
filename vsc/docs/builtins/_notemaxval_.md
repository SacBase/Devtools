# `_notemaxval_`

Compiler-internal: returns its first argument and records the second as its upper bound.

Inserted for with-loop index vectors (`iv'' = _notemaxval_(iv', upper_bound)`) so optimisations can use the extrema; removed again before code generation. Not meant for user code.

### Variants In `prf.def`

- `_notemaxval_`

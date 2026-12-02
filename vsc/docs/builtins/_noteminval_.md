# `_noteminval_`

Compiler-internal: returns its first argument and records the second as its lower bound.

Inserted for with-loop index vectors (`iv' = _noteminval_(iv, lower_bound)`) so optimisations can use the extrema; removed again before code generation. Not meant for user code.

### Variants In `prf.def`

- `_noteminval_`

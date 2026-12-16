# SaC language server

The language server and sac2c integration shared by the [VS Code extension](../vsc/README.md) and
the [JetBrains plugin](../jetbrains/README.md). It has no editor dependencies; each editor bundles
it into its own build with esbuild.

| Directory | What |
| --- | --- |
| [`src/server/`](src/server/README.md) | LSP entry point (`server.ts`) and the textDocument methods |
| [`src/sac2c/`](src/sac2c/README.md) | Finding, running and interpreting sac2c |
| `src/util/`, `src/constants/` | Text and regex helpers used by the server and the editors |
| `src/settings.ts` | Settings shape and defaults, read by the server and the editors |

```bash
npm ci
```

```bash
npm run typecheck
```

The editors import these sources through the `$lsp-server/*`, `$sac2c/*`, `$util/*`,
`$constants/*` and `$settings` aliases in their `tsconfig.json`.

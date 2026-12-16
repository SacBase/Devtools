# Shared SaC editor assets

Files used by both the [VS Code extension](../vsc/README.md) and the
[JetBrains plugin](../jetbrains/README.md).

| Directory | What |
| --- | --- |
| `syntaxes/` | TextMate grammars (SaC, sac2c output, `.sac-config`, Markdown injection) |
| `snippets/` | Code snippets, in VS Code's `.code-snippets` format |
| `docs/` | Builtin (prf) and stdlib docs shown on hover, and the language and formatter docs |
| `icons/` | SaC logos |

The VS Code extension copies these into `vsc/` before it builds (`npm run sync:common`), because
`vsce` only packages files inside the extension. The JetBrains build reads them from here.

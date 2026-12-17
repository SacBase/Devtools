# Contributing

1. For larger changes, open an [issue](https://github.com/SacBase/Devtools/issues) first.
2. Fork the repository and create a branch from `main`.
3. Make your change in the right directory and check that it builds:

   | Directory | Check | More info |
   | --- | --- | --- |
   | `vsc/` | `npm ci`, `npm run compile`, `npm run lint` | [vsc/CONTRIBUTING.md](vsc/CONTRIBUTING.md) |
   | `jetbrains/` | `./gradlew buildPlugin`, `./gradlew test` | [jetbrains/README.md](jetbrains/README.md#build) |
   | `lsp/` | `npm ci`, `npm run typecheck` | [lsp/README.md](lsp/README.md) |
   | `common/` | Build both editors | [common/README.md](common/README.md) |

4. Open a pull request and fill in the template.
5. At least one of the [code owners](.github/CODEOWNERS) must review the pull request before it is merged
   into `main`.

## AI usage

Contributions (partly) written by AI are welcome, as long as you fully disclose it:

- Check the AI box in the pull request and say which tool you used and what for.
- Show what you prompted or did as best you can: a chat link, an exported chat or your prompts.
  Remove secrets and personal data first.
- Review and test the code yourself. You are responsible for what you submit.

## Coding conventions

- Keep changes small and focused, without unrelated refactors.
- Follow the style of the surrounding code. In `vsc/`, Prettier and ESLint define it.
- Put code shared by both editors in `lsp/` and shared assets in `common/`. Don't duplicate them, and
  keep `lsp/` free of editor dependencies.
- Update the docs when behaviour or settings change.

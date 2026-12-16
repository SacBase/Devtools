/**
 * Bundles the JetBrains entry point of the SaC language server into a single file.
 *
 * The heavy lifting (diagnostics, hover, definition) lives in the shared language server in
 * ../../lsp, the formatter and outline extraction in the VS Code extension in ../../vsc; this script
 * compiles them together with the small JetBrains entry in `src/` so both editors share one
 * implementation. tsconfig.json maps the shared import aliases to those directories.
 *
 * Usage: node build.mjs [--out <output file>]
 */
import * as esbuild from "esbuild";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function readArg(name, fallback) {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const outFile = path.resolve(readArg("--out", path.join(here, "out", "server.js")));
const tsconfig = path.join(here, "tsconfig.json");
const lspServer = path.join(here, "..", "..", "lsp", "src", "server", "server.ts");

if (!fs.existsSync(lspServer)) {
  console.error(`[build] Shared language server not found at ${lspServer}; build from a full Devtools checkout.`);
  process.exit(1);
}

await esbuild.build({
  entryPoints: [path.join(here, "src", "server.ts")],
  outfile: outFile,
  bundle: true,
  platform: "node",
  target: "node18",
  format: "cjs",
  sourcemap: false,
  tsconfig,
  // Sources under ../../lsp and ../../vsc resolve their npm dependencies from our node_modules.
  nodePaths: [path.join(here, "node_modules")],
  // A few shared modules import `vscode` for types/classes only; give them a tiny stand-in.
  alias: { vscode: path.join(here, "src", "vscodeShim.ts") },
  logLevel: "info",
});

console.log(`[build] Language server bundled to ${outFile}`);

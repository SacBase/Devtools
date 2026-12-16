/**
 * Bundles the extension and the language server (from ../lsp) into out/.
 *
 * Usage: node scripts/bundle.mjs [--watch]
 */
import * as esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const watch = process.argv.includes("--watch");

const shared = {
  bundle: true,
  platform: "node",
  target: "node20",
  format: "cjs",
  sourcemap: true,
  external: ["vscode"],
  tsconfig: path.join(root, "tsconfig.json"),
  logLevel: "info",
};

const builds = [
  { ...shared, entryPoints: [path.join(root, "src", "extension.ts")], outfile: path.join(outDir, "extension.js") },
  { ...shared, entryPoints: [path.join(root, "..", "lsp", "src", "server", "server.ts")], outfile: path.join(outDir, "lsp-server", "server.js") },
];

fs.rmSync(outDir, { recursive: true, force: true });

if (watch) {
  for (const options of builds) {
    await (await esbuild.context(options)).watch();
  }
} else {
  await Promise.all(builds.map((options) => esbuild.build(options)));
}

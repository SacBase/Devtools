/**
 * Copies the shared assets from ../common into this extension, since vsce only packages files
 * inside vsc/. The copies are gitignored; edit them in ../common.
 *
 * Usage: node scripts/sync-common.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const common = path.join(root, "..", "common");

for (const dir of ["syntaxes", "snippets", "docs"]) {
  fs.rmSync(path.join(root, dir), { recursive: true, force: true });
  fs.cpSync(path.join(common, dir), path.join(root, dir), { recursive: true });
}

// icons/ also holds the VS Code icon theme, so only the logos are copied into it.
for (const file of fs.readdirSync(path.join(common, "icons"))) {
  fs.copyFileSync(path.join(common, "icons", file), path.join(root, "icons", file));
}

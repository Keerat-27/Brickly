// tsc keeps relative specifiers as written ("./utils"), but Node's ESM loader
// (used by Vitest, SSR and other non-bundler consumers) needs the file extension.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "lib";
const specifier = /(\bfrom\s+|\bimport\s*\(\s*)(["'])(\.\.?\/[^"']+?)(?<!\.js)\2/g;

for (const file of readdirSync(dir)) {
  if (!file.endsWith(".js") && !file.endsWith(".d.ts")) continue;
  const path = join(dir, file);
  const source = readFileSync(path, "utf8");
  const fixed = source.replace(specifier, (_, lead, quote, spec) => `${lead}${quote}${spec}.js${quote}`);
  if (fixed !== source) writeFileSync(path, fixed);
}

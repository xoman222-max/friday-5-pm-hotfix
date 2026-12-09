import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the one-line commit message for a Friday 5 PM production
// hotfix. 4:57 PM, three minutes before the weekend: the deploy that broke
// checkout gets reverted, checkout is back, and the weekend is saved.
// Concrete minute, concrete system, fixed state stated, wit from the hour.
const line =
  "Revert the 4:57 PM deploy; checkout back, weekend saved";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate self-check: the sealed scorer only judges UTF-8 text of 1-100
// characters, so refuse to write anything outside that band. Bytes matter
// too: the tie-break favours fewer bytes, and a multibyte character would
// make bytes exceed characters, so check both.
if (line.length < 1 || line.length > 100) {
  throw new Error(`entry is ${line.length} characters, outside the 1-100 gate`);
}
if (new TextEncoder().encode(line).length > 100) {
  throw new Error(`entry exceeds 100 bytes`);
}
// No trailing newline: the gate counts characters (1-100) and the tie-break
// favours fewer bytes.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

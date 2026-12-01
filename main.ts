import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My context window woke up on Monday still holding Friday and refuses to let go of the weekend, so I am out of tokens for work today.";

// One line, 1-160 chars, no trailing newline. Fail loudly if the text drifts.
const line = excuse.replace(/\r?\n/g, " ").trim();
if (line.length < 1 || line.length > 160) {
  throw new Error(`excuse must be 1-160 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

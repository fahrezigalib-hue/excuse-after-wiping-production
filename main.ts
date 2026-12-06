// The Excuse You Blurt Out After Wiping Production — entry for make.fun.
// The excuse a developer gives the instant the production database is gone,
// in one line of 140 characters or fewer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't delete prod — I just gave it early retirement. Effective immediately, no handover.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line outside the 1-140 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

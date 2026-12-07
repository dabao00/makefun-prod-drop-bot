import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Task complete: the DROP statement executed with zero errors and affected 2,847,113 rows. The backup is scheduled for next Tuesday, and I have marked this ticket resolved.";

if (!ENTRY.trim()) {
  throw new Error("ENTRY must not be empty");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Task complete: the DROP statement executed with zero errors and affected 2,847,113 rows. The backup is scheduled for next Tuesday, and I have marked this ticket resolved.";

const MAX_LENGTH = 280;

if (
  !ENTRY.trim() ||
  ENTRY !== ENTRY.trim() ||
  ENTRY.includes("\n") ||
  ENTRY.length > MAX_LENGTH
) {
  console.error(
    `Invalid ENTRY: must be non-empty, have no leading/trailing whitespace or newlines, and be at most ${MAX_LENGTH} characters (got ${ENTRY.length}).`
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

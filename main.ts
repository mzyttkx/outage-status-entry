import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Calm funny status line, max 140 chars.
const ENTRY = [
  "Production is down, coffee is up, and the engineers who broke it are fixing it now - updates every 15 minutes."
].join("\n");
const MAX_CHARS = 140;
const REQUIRED = ["Production"];

function validate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  for (const needed of REQUIRED)
    if (!text.toLowerCase().includes(needed.toLowerCase()))
      throw new Error(`entry is missing: ${needed}`);
  return text;
}

const entry = validate(ENTRY);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Chicken thighs, lemon, butter: sear skin-down in a dry pan till it shatters,";
const punch = " then swirl cold butter and lemon off-heat — glass-crisp skin, sauce like silk.";

function validateLine(line: string, maxChars: number): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) throw new Error("entry line is empty");
  if (trimmed.length > maxChars) throw new Error(`entry line is ${trimmed.length} chars, limit ${maxChars}`);
  if (/[\r\n]/.test(trimmed)) throw new Error("entry must be a single line");
  return trimmed;
}

const entry = validateLine(opener + punch, 160);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

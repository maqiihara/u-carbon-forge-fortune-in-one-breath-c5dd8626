import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fortune in One Breath — a single-sentence fortune for a person living in 2026.
// Wise, memorable, and aimed at a life of screens, speed and uncertainty:
// the life you want is happening off the screen, not on it.
const fortune =
  "Close the tab and open the window: the life you want is not on this screen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the sealed scorer takes 1–80 UTF-8 characters, one sentence.
if (fortune.length < 1 || fortune.length > 80 || !fortune.trim()) {
  throw new Error(`fortune must be 1-80 characters, got ${fortune.length}`);
}
writeFileSync(join(outDir, "entry.txt"), fortune + "\n", "utf8");

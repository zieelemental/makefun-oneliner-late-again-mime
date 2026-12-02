// Late Again: Funniest One-Line Excuse — make.fun entry.
//
// Why this excuse works: a mime is the one person in a lift who cannot
// help you escape it, because pressing a button would break character.
// Trapped with a mime, the silence is the punchline — forty minutes
// of nothing happening, and not a single button pressed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — I got stuck in the lift with a mime who refused to press any buttons, so we just stood there in silence for forty minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

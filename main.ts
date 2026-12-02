// Entry for the "Late Again" make.fun bounty: the funniest one-line
// excuse for being late to work. The mime is the worst possible lift
// companion — no one presses a button, no one speaks, and forty
// minutes of polite silence becomes the most believable unbelievable
// excuse. The line is 139 characters, inside the gate's 1-159 limit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — I got stuck in the lift with a mime who refused to press any buttons, so we just stood there in silence for forty minutes.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");

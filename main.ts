// One Funny Line — entry program.
//
// Writes the chosen one-liner to /output/entry.txt, exactly one line,
// 102 characters, no trailing newline. Deterministic, no network,
// no input, no randomness: every run produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE: string =
  "My Roomba ran away from home and left a note: it found someone who actually picks up after themselves.";

const OUTPUT_PATH: string = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

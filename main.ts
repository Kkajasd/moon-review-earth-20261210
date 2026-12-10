// One Line: The Moon's Review of Earth — make.fun bounty entry.
// Writes a single line (<=140 chars) in the Moon's voice to /output/entry.txt.
// Node 22, stdlib only; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I pulled your tides for four billion years, and the first time you looked up, you asked me to hold still for a photo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

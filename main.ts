// Rename the Planet — writes one line to /output/entry.txt
// Gate: 99 chars (max 200), one line, no trailing newline.
// The new name is brutally accurate about current conditions.
// (Verified: 99 chars, gate max 200.)
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "We are renaming Earth to",
  "'Mostly Water, Occasionally",
  "on Fire' to better",
  "reflect current",
  "conditions.",
];

// Join the parts with single spaces into the final line.
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

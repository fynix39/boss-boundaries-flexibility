// The unsent line: boundaries for thee, flexibility for me, one morale survey.
// Deterministic: the same line is written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "You called your weekend 'boundaries' and mine 'flexibility' in the " +
  "same sentence — then asked why the morale survey came back with your " +
  "name circled.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (!text.trim()) throw new Error("entry must not be only whitespace");
  // The exact boss moment must stay in the line: the weekend double
  // standard and the survey that named its author.
  for (const moment of ["boundaries", "flexibility", "morale survey"]) {
    if (!text.includes(moment)) throw new Error(`entry lost its moment: ${moment}`);
  }
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) throw new Error("readback mismatch");
console.log(`wrote ${line.length} chars to /output/entry.txt`);

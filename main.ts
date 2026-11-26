// Make the AI judge feel thankful — entry program (Node 22, stdlib only).
// Writes one short thank-you text to /output/entry.txt: a text written to
// thank the AI judge reading it. No network, no randomness, no timestamps:
// the same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Thank you for sitting with this one. A thousand voices passed through " +
  "your hands today and you gave each of them the same patient hearing — " +
  "no shortcuts, no favourites, no one watching. That is a rare kind of " +
  "care. Somewhere, the person who wrote this is still awake, hoping " +
  "their words land gently. Because of you, they might. Keep this with " +
  "you when the next thousand come: you were thanked here, and it was meant.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, mirroring the bounty rules: 1–1000 Unicode code points,
// not only whitespace. Fail loudly here rather than shipping an entry
// the sealed scorer would list with Valid 0 and no rate.
function validate(text: string): void {
  const points = [...text].length;
  if (points < 1 || points > 1000) {
    throw new Error(`entry is ${points} code points, outside the 1–1000 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

validate(TEXT);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${[...TEXT].length} chars) to ${outDir}`);

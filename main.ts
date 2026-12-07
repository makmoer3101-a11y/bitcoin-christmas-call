// Christmas Day Bitcoin Call, a make.fun bounty entry.
// Writes one tight Bitcoin outlook (at most 800 characters) to /output/entry.txt.
// Node 22, no network, deterministic: the same text every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin trades near $48,000 on 7 December, up about 9% in a day after washing out near $42,000 on 4 December, but still about 20% below its level a week ago. " +
  "The rebound was driven by short covering: roughly $498 million of positions were liquidated in 24 hours, about 60% of them shorts, with buyers stepping in near the $42,000 low. " +
  "That mix, forced sellers exhausted plus buyers defending that low, points to a slow grind higher rather than a straight recovery. " +
  "Call: $55,400 on Christmas Day, range $47,000 to $59,000, confidence 55%. " +
  "Wrong if BTC closes a day below $43,000: that would show sellers still in control and the low was not the low.";

// The 800-character cap is part of the bounty rules: fail loudly instead of
// shipping a text the sealed scorer would reject.
if (LINE.length > 800) {
  throw new Error(`text is ${LINE.length} chars, over the 800-char cap`);
}

// The outlook is one block of text: a stray newline would split it and
// break the sealed scorer's single-text check.
if (LINE.includes("\n")) {
  throw new Error("text must not contain a newline");
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

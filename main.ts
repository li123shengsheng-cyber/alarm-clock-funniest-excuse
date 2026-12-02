// The Alarm Clock's Funniest Excuse
// make.fun bounty u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
// Writes the funniest one-line excuse an alarm clock gives for failing to
// wake its owner (1-100 chars), spoken by the clock, to /output/entry.txt.
// Node 22 stdlib only, no network, no input. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// The line (revised): the clock rang nine times, got slapped, and obeyed
// the owner's mumbled "five more minutes" as a direct order. The revision
// sharpens the draft in three ways: one breath instead of two sentences,
// "slapped" is funnier and more physical than "swatted", and the punch is
// now the clock's deadpan bureaucracy — it did not fail, it followed orders.
// Spoken by the clock, on-subject (a missed wake-up), with the snooze
// material turned back on the owner who asked for it.
const ENTRY =
  "I rang nine times — you slapped me, mumbled 'five more minutes,' so I took it as a direct order.";

// Gate (per competition.yaml): UTF-8 text, 1-100 chars, not only whitespace,
// single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 100) {
  throw new Error(`entry is ${chars} chars, must be 1-100`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence, one breath: the line must end in a single full stop and
// contain no other sentence-ending punctuation.
if (!ENTRY.endsWith(".") || (ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);

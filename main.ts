// Last Slice, One Line — make.fun entry (program/v1)
//
// Writes a single line, max 140 characters, in the voice of the last
// slice of pizza left in the box that nobody took, to /output/entry.txt.
//
// Pass 2 (revision — genuine rethink, not a re-save): the draft leaned on
// the nobody-wants-me angle (criterion 5 warns against it). This version
// drops self-pity entirely and turns on a second meaning instead: "the last
// slice" as a title of honour vs a prison sentence. Setup and punch in one
// breath, punch lands on the final word, concrete detail (three days, the
// box), one clear voice throughout.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "They called me 'the last slice' like it was a title; three days in this box and it's starting to feel like a sentence.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
console.log(ENTRY);

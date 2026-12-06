import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "They called me 'the last slice' like it was a title; three days in this box and it's starting to feel like a sentence.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`Wrote ${line.length} characters to ${outDir}/entry.txt`);

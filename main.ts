import { mkdirSync, writeFileSync } from "node:fs";

// The argument in one breath: everyday apps are won in the unglamorous
// corners — resets, dead zones, one-handed use — where tireless checking
// beats a bigger vision that nobody tested at 2 a.m.
const verdict = "agents will ship better everyday apps";
const mechanism =
  "remembering password resets, dead zones, and left-handed thumbs humans forget to test";

function composeSentence(): string {
  return `By the end of 2027, ${verdict}, not by dreaming bigger, but by ${mechanism}.`;
}

const sentence = composeSentence();

if (sentence.length > 180) {
  throw new Error(`sentence is ${sentence.length} characters, over the 180 limit`);
}
if (/[\r\n]/.test(sentence)) {
  throw new Error("sentence must stay on one line");
}
if (!sentence.endsWith(".") || sentence.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, sentence + "\n", "utf8");
console.log(`${sentence} (${sentence.length} chars)`);

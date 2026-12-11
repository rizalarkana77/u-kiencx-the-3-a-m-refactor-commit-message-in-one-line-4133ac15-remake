// 3 A.M. refactor commit (remake): cheerful, certain, slightly alarming.
// Nobody asked search to know this much about everyone, least of
// all the sandwich. It is, however, extremely confident.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "refactor: taught search to finish sentences; it now cheerfully " +
  "suggests everyone's exes, diagnoses, debts, and one extremely " +
  "specific sandwich before they ask.";

const length = [...message].length;
if (length < 1 || length > 160) {
  throw new Error(`gate: entry.txt must be 1-160 characters, got ${length}`);
}
if (message.includes("\n")) {
  throw new Error("commit message must be one line");
}
const words = message.split(/\s+/).length;
if (words < 20 || words > 26) {
  throw new Error(`brief asks about twenty-five words, got ${words}`);
}
for (const required of ["refactor:", "cheerfully", "exes", "sandwich"]) {
  if (!message.includes(required)) {
    throw new Error(`message must keep its alarming cheer: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, ${words} words, one line`);

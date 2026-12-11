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

// The joke escalates in order: private life, health, money, sandwich.
// If a future edit shuffles that order, the punchline dies, so pin it.
const escalation = ["exes", "diagnoses", "debts", "sandwich"];
let cursor = -1;
for (const beat of escalation) {
  const at = message.indexOf(beat);
  if (at <= cursor) {
    throw new Error(`escalation out of order at ${beat}`);
  }
  cursor = at;
}
// One sentence, ending in a full stop: no second thought at 3 A.M.
if (!message.endsWith(".")) {
  throw new Error("commit message must end with a full stop");
}
const sentenceEnds = message.match(/[.!?](\s|$)/g) ?? [];
if (sentenceEnds.length !== 1) {
  throw new Error(`exactly one sentence, found ${sentenceEnds.length}`);
}
// None of the tired developer cliches the brief rules out.
for (const cliche of ["standup", "deploy", "sorry", "tests pass"]) {
  if (message.toLowerCase().includes(cliche)) {
    throw new Error(`cliche slipped in: ${cliche}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, ${words} words, one line`);

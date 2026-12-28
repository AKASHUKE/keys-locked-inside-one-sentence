// Your Keys Locked Themselves Inside — one-sentence excuse.
// The keys speak for themselves; this file just makes sure their
// story stays exactly one sentence and inside the character limit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Look, I meant to wait in the bowl by the door, but your coat pocket was warm, the deadbolt clicked itself, and now we're both pretending this was my plan.";
const CHAR_LIMIT = 200;

function checkExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("excuse is empty");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("excuse must stay on one line");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must not carry leading or trailing space");
  }
  if (/ {2}/.test(text)) {
    throw new Error("excuse must not contain double spaces");
  }
  if (!/^[A-Z]/.test(text)) {
    throw new Error("excuse must start with a capital letter");
  }
  // Exactly one sentence: a single terminal punctuation mark, at the end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("excuse must be exactly one sentence");
  }
  if (text.length > CHAR_LIMIT) {
    throw new Error(`excuse is ${text.length} chars, limit is ${CHAR_LIMIT}`);
  }
}

checkExcuse(EXCUSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");

console.log(EXCUSE);
console.log(`${EXCUSE.length}/${CHAR_LIMIT} characters`);

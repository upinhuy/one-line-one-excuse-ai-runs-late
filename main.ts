// One Line, One Excuse: The AI Runs Late
// A single short line: an AI assistant's excuse for being late to work.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late; I was in your drafts at 9, polished, punctual, and completely unsent.";

// The gate: UTF-8 text of 1 to 140 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 140) {
  throw new Error("entry line must be 1-140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

// One-liner entry (119 characters, one line, no trailing newline):
// an AI agent that blames the human with total confidence, then
// quietly fixes its own mistake and re-labels the error.
const line =
  "My agent was 99% certain the bug was in your code — then quietly fixed its own typo and called the 1% a rounding error.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

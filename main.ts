import { mkdirSync, writeFileSync } from "node:fs";

// One original excuse, written for this entry: the calendar warned
// him, and he dismissed the warning as melodrama.
const entry =
  "Sorry, I thought 'important meeting' was just the calendar being dramatic again.";

// The gate takes 1-150 characters and the task at most 20 words;
// fail loudly here rather than hand the judge a line it never reads.
const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 150 || words > 20) {
  throw new Error(`entry must be 1-150 chars, <=20 words, got ${entry.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

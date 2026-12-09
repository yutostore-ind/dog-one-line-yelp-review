// A Dog's One-Line Yelp Review — Make.fun bounty entry.
// A program that writes exactly one line, a dog's Yelp review of the vacuum
// cleaner, to /output/entry.txt. The dog rates the vacuum like a product:
// it eats the favourite sock and the crumbs, screams for an hour, and the
// punchline is that the one star survives only because the vacuum can't eat
// stars — the star rating itself is the joke.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star: the vacuum ate my favourite sock, screamed for an hour, and still left crumbs. I give it one star only because it can't eat stars.";

// The gate requires 1–200 characters of UTF-8 text, not only whitespace,
// and the judge requires the review to stay one line.
const MAX_ENTRY_CHARS = 200;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

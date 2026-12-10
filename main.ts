// Entry program for "The One-Sentence Office Joke-Off".
//
// The joke below is the entire entry: one sentence about office life,
// written to /output/entry.txt as UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// One sentence, 142 characters: the daily stand-up as a hostage video.
const joke =
  "Our daily stand-up is fifteen minutes of nine grown adults taking turns saying 'same as yesterday' like hostages reading a prepared statement.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, joke, "utf8");
}

main();

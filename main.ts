// One-Liner Laughs: A Beginner's Joke Bounty
//
// Craft notes:
// Candidates drafted:
//   1. "I would exercise more, but my couch and I are in a committed
//      relationship and it gets jealous."
//   2. "I put my phone on airplane mode, but it still refuses to take
//      me anywhere nice."
//   3. "I bought a self-help book on procrastination and will
//      definitely start it tomorrow."
//   4. "Sorry I am late, my snooze button held a tiny election and
//      won nine times."
//   5. "I am not late; my bed staged a very convincing sit-in protest
//      this morning."
// Picked #5: a funny excuse, the brief's first example, with a twist
// that lands on first read. Revised once: cut "very convincing" and
// "this morning" as wasted words, and added the hostage who agreed
// with the protest, so the punchline turns twice in one sentence
// instead of once. Light, relatable, nothing mean or dark.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision note: apology first for instant setup, then "only hostage"
// flips the victim into an accomplice, giving one line a second turn.
const entry =
  "Sorry I'm late, my bed staged a sit-in protest and I was the only hostage who agreed with it.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-200 non-blank characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error(`entry must be one line, got ${entry.split(/\r?\n/).length} lines`);
}
if (entry.includes("\u2014") || entry.includes("\u2013")) {
  throw new Error("entry must not contain em or en dashes");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);

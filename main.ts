// Your Session Has Expired: The One-Line Version That Hurts
// One line, maximum 199 characters. This entry is 72 characters.
//
// The joke is a small cruelty of timing: the system fails at the exact
// moment money is leaving, then recovers just in time to punish the
// failure it caused. The rent did not go through. The late fee did.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your session expired while paying rent. The late fee still went through.";

// Self-check: the gate is one non-blank line of 1-199 characters.
// Fail loudly rather than write an entry that would be rejected.
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (entry.length < 1 || entry.length > 199) {
  throw new Error(
    `entry length ${entry.length} is outside the allowed range 1-199`,
  );
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(`wrote /output/entry.txt (${entry.length} chars)`);
console.log(entry);

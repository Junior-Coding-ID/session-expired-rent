// main.ts v2 — one-line entry builder (Node-only, node:fs)
// Purpose: write the exact, final one-line entry to /output/entry.txt.
// The entry text below is frozen; only the self-checks around it evolved
// (v1: basic length gate -> v2: single-line, non-blank, and exact gates).
// No trailing newline is written: the file must contain the entry and
// nothing else, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "Your session expired while paying rent. The late fee still went through.";

// --- Self-checks (fail loudly before writing anything) ---
// 1) Non-blank: an empty or whitespace-only entry is never valid.
if (entry.trim().length === 0) {
  throw new Error("entry is blank");
}
// 2) Single-line: the bounty asks for one line, so no CR/LF may sneak in.
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line (no CR/LF)");
}
// 3) Exact length gate: 1-199 chars, and this frozen entry is exactly 72.
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry length ${entry.length} outside 1-199`);
}
if (entry.length !== 72) {
  throw new Error(`entry length ${entry.length} !== expected 72`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);

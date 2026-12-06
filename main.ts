// Last Slice, One Line — entry program for make.fun.
// Writes a single one-liner, in the voice of the last slice of pizza
// nobody took, to /output/entry.txt and checks the 140-character gate.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I've waited 11 hours in this box and even the dog walked past me — the same dog who ate a sock yesterday.";

const MAX_CHARS = 140;

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line with no surrounding space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
const sha = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${chars} characters to /output/entry.txt (sha256 ${sha})`);

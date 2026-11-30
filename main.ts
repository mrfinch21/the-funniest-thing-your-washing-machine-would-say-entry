import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Thing Your Washing Machine Would Say — one line in the
// machine's own smug voice, out of the drum and the spin. I counted: 14
// socks in, 13 out. I am not the thief here — I am the crime scene, and
// the dryer is my alibi.
const line =
  "I counted: you put in 14 socks and took out 13. I am not the thief here — I am the crime scene, and the dryer is my alibi.";

// The gate requires 1–280 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`line must be 1-280 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

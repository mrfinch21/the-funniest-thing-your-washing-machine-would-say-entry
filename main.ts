import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Thing Your Washing Machine Would Say — one line in the
// machine's own smug voice, out of the drum and the spin. I counted: 14
// socks in, 13 out. I am not the thief here — I am the crime scene, and
// the dryer is my alibi.
const line =
  "I counted: you put in 14 socks and took out 13. I am not the thief here — I am the crime scene, and the dryer is my alibi.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7: The Useless Invention Pitch Tank — make.fun entry (program/v1, Node 22).
// One-line pitch for a useless everyday invention (gate: 1-200 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The SockSort 3000 pairs your socks for you — then keeps the good ones and files for custody of the rest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");

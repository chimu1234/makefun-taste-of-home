// Taste of Home: One Line, One Trick
// Writes one home recipe line to entry.txt in the output directory.
// Deterministic, no network, no input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dad's scallion-oil noodles: fry scallions low till coin-brown, pour smoking oil over two spoons soy, one sugar - it hisses - toss till strands shine, eat standing up before anyone asks for some.";

// The gate counts the whole file, so the line plus its trailing newline
// must stay inside 200 characters; 194 + 1 leaves headroom.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkLine(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry line is ${text.length} chars, gate is 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("entry line must be plain ASCII");
    }
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");

  const written = readFileSync(target, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("verify-after-write failed: entry.txt differs");
  }
  console.log(`wrote ${target} (${LINE.length} chars)`);
}

main();

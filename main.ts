// Funniest CAPTCHA One-Liner — make.fun bounty entry
//
// Writes the single one-liner (a CAPTCHA challenge speaking to the human
// trying to prove they are not a robot) to `<output-dir>/entry.txt`.
// The output directory is taken from the first CLI argument, else the
// MAKEFUN_OUTPUT_DIR environment variable, else `/output` (the make.fun
// program/v1 harness default).
//
// Node 22 stdlib only — no dependencies, no network. Deterministic: every
// run writes byte-identical output.
//
// The joke, beat by beat, in the machine's own voice:
//   1. The accusation, with a suspiciously exact number: the click itself
//      was too fast to be human — the proof of humanity is the evidence
//      against it.
//   2. The smug rule it invents on the spot: hesitation is human, speed
//      is robotic.
//   3. The fake-polite second chance, which is really a dare to perform
//      being human more convincingly.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = [
  "You clicked 'I'm not a robot' in 0.4 seconds.",
  'A human hesitates.',
  'A robot clicks.',
  'Try again, slower — like you mean it.',
].join(' ');

const OUTPUT_DIR = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function validate(line: string): void {
  // The bounty gate requires UTF-8 text of 1–200 characters, not only
  // whitespace, on a single line. Fail loudly here instead of shipping
  // an entry the gate would refuse.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`LINE is ${line.length} characters; must be 1–200.`);
  }
  if (line.trim().length === 0) {
    throw new Error('LINE must not be only whitespace.');
  }
  if (line.includes('\n')) {
    throw new Error('LINE must be a single line.');
  }
}

function main(): void {
  validate(LINE);

  // Clear the output directory's contents, never the directory itself:
  // the grader bind-mounts it, so deleting it fails with EBUSY.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
  console.error(`wrote ${LINE.length} characters to ${join(OUTPUT_DIR, 'entry.txt')}`);
}

main();

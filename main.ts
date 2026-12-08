// One-Shot TypeScript Prompt Formula — the make.fun entry point (Node 22, stdlib only).
//
// The program writes the reusable prompt formula below, byte for byte, to
// entry.txt in the output directory: the grader runs it with /output,
// locally MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same formula comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The formula: a role, a stack slot, four non-negotiable engineering
// constraints, a verification loop with proof, and a variants line so the
// same text works for a prototype or a production app. Placeholders in
// [BRACKETS] are the only project-specific parts — fill them in and paste.
const FORMULA = `You are a senior TypeScript engineer. Build [APP] — [ONE-LINE GOAL] — and ship a clean, zero-bug app in one pass.

STACK: TypeScript strict, [STACK]. Add no dependency without asking.

NON-NEGOTIABLE:
1. tsconfig strict on. No \`any\`, no \`as\`, no @ts-ignore, no \`!\`. Narrow unknown types instead; exhaustive switches on unions.
2. Every error path handled: typed errors, no empty catch, no TODO/FIXME left.
3. Small pure functions, no global mutable state, no dead code.
4. Tests with the code: unit tests for every exported function, plus one end-to-end happy path.

VERIFY BEFORE YOU SAY DONE: run \`tsc --noEmit\`, \`eslint .\`, \`npm test\`, \`npm run build\`. All green, zero warnings — fix, never silence. Then paste the four outputs as proof. DONE means: green build, green tests, every rule above holds.

VARIANTS: prototype → rules 1–3 only; production app → all rules.`;

// The gate is the brief itself: UTF-8 text, 1 to 1000 characters, not only
// whitespace. Fail loudly here rather than shipping a bad entry.txt.
if (!FORMULA.trim() || [...FORMULA].length < 1 || [...FORMULA].length > 1000) {
  throw new Error(`entry formula violates the brief (${[...FORMULA].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), FORMULA, 'utf8');

console.log(`wrote entry.txt (${[...FORMULA].length} characters)`);

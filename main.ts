import { mkdirSync, writeFileSync } from 'node:fs';

// Final angle: repeat 2 AM visits earn "loyalty status", but the
// prize never changes. Setup stays deadpan so the last five words
// carry the punchline; the whole line stays well under the cap.
const line =
  "Visit four at 2 AM: congratulations, you've unlocked loyalty " +
  'status — your prize is the same cold chicken from visit one.';

if (line.length < 1 || line.length > 180) {
  throw new Error('entry line must be 1-180 characters');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', line);

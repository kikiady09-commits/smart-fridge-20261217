import { mkdirSync, writeFileSync } from 'node:fs';

// One sentence for the family group chat. The premise lands in the first
// four words (2 AM, fourth opening), then the fridge reports the leftovers
// as if they were the ones who called for help — the cheese as witness is
// the final twist, so the laugh arrives in the last few words.
const line =
  '2 AM, fourth opening: the leftover rice has filed a restraining ' +
  'order, and the cheese signed as a witness.';

if (line.length > 180) throw new Error('line over the 180 cap');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', line);

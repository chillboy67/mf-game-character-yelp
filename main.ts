// Entry for make.fun bounty u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.
// One line, written verbatim to entry.txt; deterministic, no external
// references.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "2/5 stars. He loots my pockets, skips every cutscene I rehearsed, and calls it strategy; I have died 400 times so he could check if fall damage was 'still a thing.'";

writeFileSync(outDir + '/entry.txt', line);

// He also saved right before the boss. He knew. He always knows.

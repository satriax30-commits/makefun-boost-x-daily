// Boost-posts entry for make.fun's "Boost make.fun's newest posts on X"
// bounty (Node 22, standard library only).
//
// The entry is the X posts themselves: up to four quote posts from one public
// account, each answering a different @makefunai post from the bounty pool.
// The program reads the list from the repository root and writes an
// identical copy to the output directory, where the gate reads it. Nothing
// this program writes about the posts is scored — the house reads each post
// on X itself, through FxTwitter, and scores reposts, quotes and likes.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

let list: string;
try {
  list = readFileSync(SOURCE, 'utf8');
} catch (err) {
  console.error(`could not read POSTS.json from ${SOURCE}: ${(err as Error).message}`);
  process.exit(1);
}

// Fail loudly on malformed JSON instead of handing the gate a broken list.
try {
  JSON.parse(list);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

// Byte-for-byte copy: what the gate reads is exactly what the repo holds.
writeFileSync(TARGET, list);

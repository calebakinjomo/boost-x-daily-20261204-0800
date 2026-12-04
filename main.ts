// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261204-0800). Node 22, standard library only.
//
// The entry is the posts themselves: up to 4 of my own posts on X, each a
// quote of a different one of @makefunai's newest posts, each carrying
// make.fun and my play code in its own words. This program only hands their
// addresses to the house: it reads POSTS.json from the repository root,
// checks it is a JSON object with a "posts" list of X post addresses, and
// copies it to the output directory, where the gate reads it. Nothing else
// is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(source, 'utf8');
// Tolerate a UTF-8 byte-order mark at the start of the file, so an editor
// that saves one does not break the entry.
const text = raw.replace(/^\uFEFF/, '');
let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be a JSON object with a "posts" list.');
  process.exit(1);
}
// A trailing slash is cosmetic: an address with one names the same post
// as the same address without it, so strip it before checking the list.
const posts = (parsed as { posts: unknown[] }).posts.map((post) =>
  typeof post === 'string' ? post.replace(/\/+$/, '') : post,
);
if (posts.length > 4) {
  console.error('POSTS.json lists more than the 4 posts the bounty allows.');
  process.exit(1);
}
for (const post of posts) {
  if (
    typeof post !== 'string' ||
    !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)
  ) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
}
// The house counts a duplicated address once, so a list naming the same
// post twice is a mistake, not a second entry: refuse it loudly.
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json lists the same post address more than once.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// Write the validated list under both names the house may read: the
// entry file and the source name.
const targets = [join(OUTPUT_DIR, 'entry.txt'), join(OUTPUT_DIR, 'POSTS.json')];
for (const target of targets) {
  try {
    copyFileSync(source, target);
  } catch (err) {
    console.error(
      `POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`,
    );
    process.exit(1);
  }
  // Read each copy back and confirm it is byte-identical to the validated
  // source, so a partial or corrupted write fails loudly instead of
  // silently handing the gate bad bytes.
  const copied = readFileSync(target);
  if (!copied.equals(Buffer.from(raw, 'utf8'))) {
    console.error(`Copy to ${target} does not match POSTS.json byte for byte.`);
    process.exit(1);
  }
}
console.log(`Wrote ${posts.length} post address(es) to ${targets.join(' and ')}.`);

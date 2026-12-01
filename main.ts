// Entry runner for boost-x-daily-20261201-0600 on make.fun.
//
// The entry itself is not code: it is up to four posts on X, each quoting or
// replying to a different @makefunai post from the pool, all posted from one
// public account. This program has exactly one job for the grader — read the
// list of those posts out of POSTS.json at the repository root, check that the
// list is well formed, and hand an unchanged copy of it to the output
// directory. The house reads POSTS.json from the repository and the posts
// themselves from X; nothing this program writes is scored.
//
// It runs on Node 22 with the standard library only. No network, no clock,
// no files outside the repository, no randomness — the two runs the grader
// performs must produce byte-identical output, so the copy is passed through
// exactly as read, with no reformatting and no added newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A post address is an x.com or twitter.com status URL. The house also reads
// www. and mobile. prefixes and /i/web/status/<id> forms, but this entry
// only ever writes the plain https://x.com/<handle>/status/<id> form. A
// placeholder that is not a real post address fails here on purpose: the
// grader must never see a silent empty entry.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+(\?.*)?(#.*)?$/;

function readPostList(): string {
  const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
  const data: unknown = JSON.parse(raw);

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  if (posts.length === 0 || posts.length > 4) {
    throw new Error("POSTS.json must list between 1 and 4 posts");
  }
  const seen = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== "string" || !POST_URL.test(entry)) {
      throw new Error(`not a valid X post address: ${String(entry)}`);
    }
    const id = entry.match(/\/status\/(\d+)/)?.[1];
    if (id !== undefined) {
      if (seen.has(id)) {
        throw new Error(`post listed twice: ${id}`);
      }
      seen.add(id);
    }
  }
  return raw;
}

function main(): void {
  const raw = readPostList();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "POSTS.json"), raw, "utf8");
}

try {
  main();
} catch (error) {
  console.error(`entry runner failed: ${(error as Error).message}`);
  process.exit(1);
}

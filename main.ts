// Boost X, 30 Dec 2026 opening on make.fun — round fifteen.
// Keeps the entry list honest: one author, unique posts.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const home = process.env.MAKEFUN_BOT_DIR ?? '.';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const fail = (why: string): never => {
  console.error(`r15 ${why}`);
  process.exit(1);
};

let data: { posts?: unknown } = {};
try {
  data = JSON.parse(readFileSync(join(home, 'POSTS.json'), 'utf8'));
} catch {
  fail('unreadable');
}

if (!Array.isArray(data.posts)) fail('posts missing');
const list = data.posts as unknown[];
if (list.length < 1 || list.length > 4) fail('count');

const seen = new Set<string>(); // post ids seen
const outList: string[] = [];
let author = '';

for (const item of list) {
  if (typeof item !== 'string') fail('type');
  const url = item.trim();
  const m = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/.exec(url);
  if (!m) fail(url);
  author ||= m[1].toLowerCase();
  if (m[1].toLowerCase() !== author) fail('mixed authors');
  if (seen.has(m[2])) fail('repeat');
  seen.add(m[2]);
  outList.push(url);
}

if (author === 'makefunai') fail('pool author');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'POSTS.json'), JSON.stringify({ posts: outList }, null, 2) + '\n');
console.log(`r15 ${outList.length} posts @${author}`);

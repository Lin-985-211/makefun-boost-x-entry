import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postsSource = join(BOT_DIR, 'POSTS.json');
const postsTarget = join(OUTPUT_DIR, 'POSTS.json');
console.log('boost-x entry: publishing POSTS.json for make.fun');
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsSource, postsTarget);
  console.log('boost-x entry: POSTS.json copied');
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${err.message}`);
  process.exit(1);
}

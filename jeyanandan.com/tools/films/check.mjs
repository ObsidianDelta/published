// Run after a build: every film that src/data/films.js lists has its files in dist/, none over the 25 MiB that
// Cloudflare Pages takes.
import { existsSync, statSync } from 'node:fs';
import { FILMS } from '../../src/data/films.js';
const dir = new URL('../../dist/films/', import.meta.url).pathname;
const want = Object.entries(FILMS).flatMap(([slug, f]) => (f.tall ? ['', '-tall'] : ['']).flatMap((s) => [`${slug}${s}.mp4`, `${slug}${s}.jpg`]));
const wrong = want.filter((n) => !existsSync(dir + n) || statSync(dir + n).size > 25 * 1024 * 1024 || statSync(dir + n).size < 5000);
if (wrong.length) { console.error('missing, empty or over 25 MiB:', wrong.join(', ')); process.exit(1); }
console.log(`${want.length} film files in place`);

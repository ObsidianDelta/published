// Brings the finished films into public/films/ before a build. They are kept in the release named below, not
// in git: twelve films in two shapes are about half a gigabyte, and every checkout would carry them.
//   GITHUB_TOKEN=... GITHUB_REPOSITORY=owner/name node tools/films/fetch.mjs
// Stops with an error if a film that src/data/films.js lists is missing or too big, so a deploy can never take
// a film off the live site or show an empty player.
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { FILMS } from '../../src/data/films.js';

export const RELEASE = 'jeyanandan-films';
const LIMIT = 25 * 1024 * 1024; // Cloudflare Pages takes no bigger file
const out = new URL('../../public/films/', import.meta.url).pathname;
const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repo, GITHUB_API_URL: api = 'https://api.github.com' } = process.env;
const get = async (url, accept) => {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: { authorization: `Bearer ${token}`, accept, 'user-agent': 'jeyanandan-films' } });
      if (!r.ok) throw new Error(`${r.status} for ${url}`);
      return r;
    } catch (e) {
      if (i === 4) throw e;
      await new Promise((ok) => setTimeout(ok, i * 3000));
    }
  }
};

const want = Object.entries(FILMS).flatMap(([slug, f]) =>
  ['', ...(f.tall ? ['-tall'] : [])].flatMap((s) => [`${slug}${s}.mp4`, `${slug}${s}.jpg`]));
mkdirSync(out, { recursive: true });
const { id } = await (await get(`${api}/repos/${repo}/releases/tags/${RELEASE}`, 'application/vnd.github+json')).json();
const have = new Map();
for (let page = 1; ; page++) {
  const list = await (await get(`${api}/repos/${repo}/releases/${id}/assets?per_page=100&page=${page}`, 'application/vnd.github+json')).json();
  for (const a of list) have.set(a.name, a);
  if (list.length < 100) break;
}
const wrong = want.filter((n) => !have.has(n) || have.get(n).size > LIMIT);
if (wrong.length) throw new Error(`missing or over 25 MiB in release ${RELEASE}: ${wrong.join(', ')}`);
const queue = want.filter((n) => !existsSync(out + n) || statSync(out + n).size !== have.get(n).size);
const all = queue.length;
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let n; (n = queue.pop()); ) {
    const body = Buffer.from(await (await get(have.get(n).url, 'application/octet-stream')).arrayBuffer());
    if (body.length !== have.get(n).size) throw new Error(`${n} came down as ${body.length} bytes, not ${have.get(n).size}`);
    writeFileSync(out + n, body);
  }
}));
console.log(`${want.length} film files in place, ${all} fetched`);

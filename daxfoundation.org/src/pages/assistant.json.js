// /assistant.json: what assistant.js answers from. Made at build time from the same lists the pages use.
import { groups } from '../data/pages.js';
import { library } from '../data/library.js';
import { posts } from './_posts.js';
import { isReleased } from '../../lib-functions/released.js';

const pages = groups.flatMap((g) => g.pages.filter(([path]) => !path.includes('#')).map(([path, title, note]) => ({ path, title, about: note || g.title })));
const writing = posts.filter((p) => isReleased(`/writing/${p.slug}/`)).map((p) => ({ path: `/writing/${p.slug}/`, title: p.title }));
const lessons = library.filter((e) => /^https?:/.test(e.url) || isReleased(e.url.split('#')[0]))
  .map(({ title, url, play, kind, lang, subject, chairs, note }) => ({ title, url, ...(play && { play }), kind, lang, subject, for: chairs, note }));

export const GET = () => new Response(JSON.stringify({ pages, writing, lessons }), { headers: { 'content-type': 'application/json' } });

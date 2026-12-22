// Runs after the build. Released pages must not send a reader to a page that is
// still in the research preview (they would meet a login screen), so a link to one
// becomes plain text. When a section is released, its links come back by themselves.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { isReleased } from '../lib-functions/released.js';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://daxfoundation.org';
// "/" always leads somewhere public: the veil sends it to the gift.
const open = (path) => path === '/' || isReleased(path);

export function unlinkHidden(html, page) {
  let n = 0;
  const out = html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (whole, attrs, inner) => {
    const href = /\shref="([^"]*)"/.exec(attrs)?.[1];
    if (!href) return whole;
    const url = new URL(href.replace(/&#38;|&amp;/g, '&'), SITE + page);
    if (url.origin !== SITE || open(url.pathname)) return whole;
    n += 1;
    return `<span data-in-preview>${inner}</span>`;
  });
  return { html: out, n };
}

function* pages(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* pages(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  let total = 0;
  for (const file of pages(DIST)) {
    const page = '/' + relative(DIST, file).split(sep).join('/').replace(/index\.html$/, '');
    if (!isReleased(page)) continue;
    const { html, n } = unlinkHidden(readFileSync(file, 'utf8'), page);
    if (n) { writeFileSync(file, html); total += n; }
  }
  console.log(`released-links: ${total} link(s) to preview pages turned into text`);
}

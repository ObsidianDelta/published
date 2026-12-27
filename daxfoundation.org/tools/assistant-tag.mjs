// Runs after the build. Pages copied from public/ (showcases, samples, the player, the gift) don't go through a
// layout, so they get assistant.js here. There it only offers its tools to the browser: `data-quiet` means no
// switch and no assistant view, because some of these pages are a child's, and those never mention AI.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TAG = '<script defer src="/assistant.js" data-quiet></script>';
export const tagged = (html) => (html.includes('src="/assistant.js"') || !html.includes('</head>') ? html : html.replace('</head>', () => `${TAG}</head>`));

if (process.argv[1] === new URL(import.meta.url).pathname) {
  let n = 0;
  const root = process.argv[2] || 'dist';
  for (const f of readdirSync(root, { recursive: true })) {
    if (!f.endsWith('.html')) continue;
    const file = join(root, f);
    const was = readFileSync(file, 'utf8');
    const html = tagged(was);
    if (html !== was) { writeFileSync(file, html); n += 1; }
  }
  console.log(`assistant-tag: added to ${n} page(s)`);
}

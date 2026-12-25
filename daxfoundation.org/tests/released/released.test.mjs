import test from 'node:test';
import assert from 'node:assert/strict';
import { isReleased } from '../../lib-functions/released.js';
import { onRequest } from '../../functions/_middleware.js';
import { unlinkHidden } from '../../tools/released-links.mjs';

const visit = (path) => onRequest({
  request: new Request('https://daxfoundation.org' + path),
  next: async () => new Response('page'),
});

test('released pages and the files they load are served, still noindex', async () => {
  for (const p of ['/', '/?v=1', '/gift/', '/figures/front/card.jpg', '/metadax', '/metadax/', '/metadax/guide/', '/metadax/play/', '/privacy/', '/security/', '/_astro/a.css', '/robots.txt', '/version.json', '/.well-known/security.txt']) {
    const res = await visit(p);
    assert.equal(res.status, 200, p);
    assert.match(res.headers.get('X-Robots-Tag'), /noindex/);
  }
});

test('everything else still goes to the gift', async () => {
  for (const p of ['/home/', '/writing/', '/explain/skippy-dax/', '/about/', '/preview/', '/metadaxother/', '/metadax/epic', '/metadax/epic/', '/metadax/%65pic/', '/metadax//epic/', '/metadax/Epic/', '/sitemap.xml']) {
    const res = await visit(p);
    assert.equal(res.status, 302, p);
    assert.equal(res.headers.get('Location'), '/gift/');
  }
  assert.equal(isReleased('/%E0%A4%A'), false);
});

test('links to preview pages become text; the rest are untouched', () => {
  const keep = '<a href="/">Home</a><a class="x" href="/metadax/guide/">Guide</a><a href="https://github.com/x">Git</a><a href="#top">Top</a><a href="../">Up</a>';
  assert.deepEqual(unlinkHidden(keep, '/metadax/tutor/'), { html: keep, n: 0 });
  const { html, n } = unlinkHidden('<a class="b" href="/writing/run-it-with-us/"><b>Run it</b></a>', '/metadax/research/');
  assert.equal(n, 1);
  assert.equal(html, '<span data-in-preview><b>Run it</b></span>');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { isReleased } from '../../lib-functions/released.js';
import { onRequest } from '../../functions/_middleware.js';
import { unlinkHidden } from '../../tools/released-links.mjs';
import { tagged } from '../../tools/assistant-tag.mjs';

const visit = (path) => onRequest({
  request: new Request('https://daxfoundation.org' + path),
  next: async () => new Response('page'),
});

test('released pages and the files they load are served, still noindex', async () => {
  for (const p of ['/', '/?v=1', '/gift/', '/figures/front/card.jpg', '/metadax', '/metadax/', '/metadax/guide/', '/metadax/play/', '/privacy/', '/security/', '/_astro/a.css', '/robots.txt', '/version.json', '/assistant.js', '/assistant.json', '/.well-known/security.txt',
    '/definitions', '/definitions/', '/constraint-protocol/', '/explain/', '/explain/skippy-dax/01-what/', '/writing/', '/writing/run-it-with-us/', '/writing/feed.xml', '/metadax/epic/', '/about/', '/contact/', '/partners/', '/partners/gesture-library/', '/partners/gesture-library/ar/', '/api/preview-signup', '/admin/preview/', '/admin/preview/export.csv', '/writing/a-gift-and-an-open-call/', '/press/', '/site-index/', '/what-this-is/', '/films/', '/films/before-words.mp4', '/films/before-words-tall.mp4']) {
    const res = await visit(p);
    assert.equal(res.status, 200, p);
    assert.match(res.headers.get('X-Robots-Tag'), /noindex/);
  }
});

test('everything else still goes to the gift', async () => {
  for (const p of ['/preview/', '/films/hey-skippy-01-family-hub.mp4', '/films/39.4-from-the-dark.mp4', '/metadaxother/', '/homework/', '/sitemap.xml', '/admin/', '/admin/other/', '/api/other']) {
    const res = await visit(p);
    assert.equal(res.status, 302, p);
    assert.equal(res.headers.get('Location'), '/gift/');
  }
  assert.equal(isReleased('/%E0%A4%A'), false);
});

test('a publication that is held back goes to the list of publications', async () => {
  for (const p of ['/writing/hinton-04-the-turning/', '/writing/everybody-moves-05-team-up-with-anyone']) {
    const res = await visit(p);
    assert.equal(res.status, 302, p);
    assert.equal(res.headers.get('Location'), '/writing/');
  }
  assert.equal(isReleased('/writing/hinton-01-the-teacher/'), true);
  assert.equal(isReleased('/writing/hinton-03-the-students/'), true);
});

test('the old home page goes to the front page', async () => {
  for (const p of ['/home', '/home/']) {
    const res = await visit(p);
    assert.equal(res.status, 302, p);
    assert.equal(res.headers.get('Location'), '/');
  }
});

test('links to preview pages become text; the rest are untouched', () => {
  const keep = '<a href="/">Home</a><a class="x" href="/metadax/guide/">Guide</a><a href="https://github.com/x">Git</a><a href="#top">Top</a><a href="../">Up</a>';
  assert.deepEqual(unlinkHidden(keep, '/metadax/tutor/'), { html: keep, n: 0 });
  const { html, n } = unlinkHidden('<a class="b" href="/preview/"><b>Preview</b></a>', '/metadax/research/');
  assert.equal(n, 1);
  assert.equal(html, '<span data-in-preview><b>Preview</b></span>');
});

test('static pages get the assistant tools once, without the view', () => {
  const once = tagged('<html><head></head><body></body></html>');
  assert.match(once, /<script defer src="\/assistant\.js" data-quiet><\/script><\/head>/);
  assert.equal(tagged(once), once);
});

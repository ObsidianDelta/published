// What is out of the research preview on daxfoundation.org. ONE list, read by the
// veil middleware (functions/_middleware.js), the site menu and footer, and
// tools/released-links.mjs. Cloudflare Access keeps its own list of login-only
// paths: scripts/cf/research-preview-gate.mjs. Opening a page means changing both.
//
// 2026-12-22 (Jason: "let's release Metadax"): /metadax/ and the policies are out.
// 2026-12-25 (Jason: a front page like obsidiandelta.com's): / is a page of its own again.
// 2026-12-27 (Jason: "I need everything that we had up for metadax before up and running,
// especially like the definition sections"): what was public before 15 November is back,
// except /home/ (the front page took its place; the middleware sends it to /) and
// /preview/, the sign-up list, which waits for his word.
// 2026-12-27, evening (Jason: "create those videos and put them live"): /films/ is out, with the new
// films only. The two older ones are held below.
const FRONT = '/';
export const RELEASED = [
  '/gift/', '/metadax/', '/privacy/', '/security/',
  '/about/', '/constraint-protocol/', '/contact/', '/definitions/', '/explain/', '/films/', '/partners/', '/press/', '/site-index/', '/what-this-is/', '/writing/',
];

// Inside a released section, but still in preview.
// 2026-12-27 (Jason: "put one up for Hinton, one up for Arnold ... we're reworking all of those
// series"): the later parts wait here until each one is rewritten. The middleware sends their
// addresses to /writing/. To release one, take its line out. Parts 2 and 3 are out (same day), `unlisted`:
// the list keeps one piece per series, and part 1 links to them.
export const HELD = [
  '/films/39.4-from-the-dark.mp4', '/films/hey-skippy-01-family-hub.mp4', // the films from before, being redone
  '/writing/hinton-04-the-turning/', '/writing/hinton-05-what-a-teacher-is-for/',
  '/writing/everybody-moves-04-progress-not-profit/', '/writing/everybody-moves-05-team-up-with-anyone/',
];

// Shared files that released pages load.
const ASSET_DIRS = ['/_astro/', '/figures/', '/og/', '/.well-known/'];
const ASSET_FILES = ['/favicon.svg', '/robots.txt', '/logo.png', '/og.png', '/version.json', '/assistant.js', '/assistant.json'];
// The Gesture Lab registration form on /partners/ posts here.
const ENDPOINTS = ['/api/preview-signup'];
// Jason's private list of those registrations: behind its own Cloudflare Access login, and
// functions/admin/preview checks that login again itself.
const ADMIN = '/admin/preview/';

const under = (path, dir) => path === dir.slice(0, -1) || path.startsWith(dir);

export function isReleased(pathname) {
  // Compare the decoded path, so /metadax/%65pic/ is held like /metadax/epic/.
  let p;
  try { p = decodeURIComponent(pathname); } catch { return false; }
  p = p.replace(/\/{2,}/g, '/');
  if (p === FRONT) return true;
  if (ASSET_FILES.includes(p) || ENDPOINTS.includes(p) || ASSET_DIRS.some((d) => p.startsWith(d))) return true;
  if (HELD.some((d) => under(p.toLowerCase(), d))) return false;
  return under(p, ADMIN) || RELEASED.some((d) => under(p, d));
}

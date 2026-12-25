// What is out of the research preview on daxfoundation.org. ONE list, read by the
// veil middleware (functions/_middleware.js), the site menu and footer, and
// tools/released-links.mjs. Cloudflare Access keeps its own list of login-only
// paths: scripts/cf/research-preview-gate.mjs. Opening a page means changing both.
//
// 2026-12-22 (Jason: "let's release Metadax"): /metadax/ and the policies are out.
// 2026-12-25 (Jason: a front page like obsidiandelta.com's): / is a page of its own again.
const FRONT = '/';
export const RELEASED = ['/gift/', '/metadax/', '/privacy/', '/security/'];

// Inside a released section, but still in preview. /metadax/epic/ describes
// Skippy DAX, which is not public yet.
export const HELD = ['/metadax/epic/'];

// Shared files that released pages load.
const ASSET_DIRS = ['/_astro/', '/figures/', '/og/', '/.well-known/'];
const ASSET_FILES = ['/favicon.svg', '/robots.txt', '/logo.png', '/og.png', '/version.json'];

const under = (path, dir) => path === dir.slice(0, -1) || path.startsWith(dir);

export function isReleased(pathname) {
  // Compare the decoded path, so /metadax/%65pic/ is held like /metadax/epic/.
  let p;
  try { p = decodeURIComponent(pathname); } catch { return false; }
  p = p.replace(/\/{2,}/g, '/');
  if (p === FRONT) return true;
  if (ASSET_FILES.includes(p) || ASSET_DIRS.some((d) => p.startsWith(d))) return true;
  if (HELD.some((d) => under(p.toLowerCase(), d))) return false;
  return RELEASED.some((d) => under(p, d));
}

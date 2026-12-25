// Drives the light behind the front page. One fixed canvas; the section on screen decides
// which picture it shows. Sections say what they want in the markup:
//   data-light="hole | mark | sound | hand | rings | world | out"
// Without WebGL 2, or without this script, the still picture in the page stays. With reduced
// motion asked for, each picture is drawn once and does not move.
import { HOLE_VS, HOLE_FS, POINTS_VS, POINTS_FS } from './shaders.js';

const SHAPES = { hole: 0, mark: 1, sound: 2, hand: 3, rings: 4, world: 5, out: 6 };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

export function start(canvas, { sections, texts, button }) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const why = gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('\n') + gl.getProgramInfoLog(p);
      throw new Error('light: ' + why);
    }
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n);
    }
    return { p, u };
  }

  let hole, points, quad, cloud, count;
  function build() {
    hole = program(HOLE_VS, HOLE_FS); points = program(POINTS_VS, POINTS_FS);
    quad = gl.createVertexArray(); gl.bindVertexArray(quad);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    let at = gl.getAttribLocation(hole.p, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    count = Math.min(innerWidth, innerHeight) < 600 ? 60000 : 100000;
    const d = new Float32Array(count * 4); for (let i = 0; i < d.length; i++) d[i] = Math.random();
    cloud = gl.createVertexArray(); gl.bindVertexArray(cloud);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    at = gl.getAttribLocation(points.p, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 4, gl.FLOAT, false, 0, 0);
  }
  try { build(); } catch (e) { console.warn(e); return null; }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 1, H = 1, t = 20, last = 0, raf = 0, held = false, slow = 0, quick = 0, ratio = 0, lost = false;
  let hi = [1, 1, 1];
  let quality = 0.85; // of a CSS pixel, for the hole only; it follows how fast this device draws

  function size(r) {
    W = canvas.clientWidth; H = canvas.clientHeight; ratio = r;
    const w = Math.round(W * r), h = Math.round(H * r);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  // Where the reader is: the picture for this section, the next one, and how far between.
  function where() {
    const mid = innerHeight / 2;
    let i = 0;
    const rects = sections.map((s) => s.el.getBoundingClientRect());
    rects.forEach((r, k) => { if (r.top <= mid) i = k; });
    const r = rects[i], next = rects[i + 1], span = innerHeight * 0.42;
    // the change happens around the seam between two sections
    let a = i, b = i, m = 0;
    if (next && next.top - mid < span) { b = i + 1; m = 0.5 - (next.top - mid) / span / 2; }
    else if (i > 0 && mid - r.top < span) { a = i - 1; m = 0.5 + (mid - r.top) / span / 2; }
    return { a, b, m: clamp(m), rects };
  }

  function drawHole(fade, dive) {
    size(Math.min(quality, devicePixelRatio || 1));
    gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.BLEND);
    gl.useProgram(hole.p); gl.bindVertexArray(quad);
    const tall = H > W, u = hole.u;
    gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform1f(u.uT, t);
    gl.uniform1f(u.uFade, fade); gl.uniform1f(u.uDive, dive);
    gl.uniform3f(u.uView, 0.5, tall ? 0.69 : 0.71, (tall ? Math.min(W * 1.02, H * 0.62) : Math.min(W * 0.72, H * 0.86)) * ratio);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function drawPoints(a, b, m, fade, turn) {
    size(Math.min(devicePixelRatio || 1, 2));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(points.p); gl.bindVertexArray(cloud);
    const tall = H > W, u = points.u; const { x, y, half } = place(a, b, m);
    gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform1f(u.uT, t); gl.uniform1f(u.uFade, fade);
    gl.uniform1f(u.uMix, m); gl.uniform1i(u.uA, a); gl.uniform1i(u.uB, b); gl.uniform1f(u.uTurn, turn);
    gl.uniform3f(u.uHi, ...hi);
    gl.uniform1f(u.uPx, 1.5 * ratio); gl.uniform1f(u.uGain, tall ? 0.42 : 0.36);
    gl.uniform1f(u.uGrow, tall ? 0.8 : 1.5);
    gl.uniform3f(u.uC, x, 1 - y, half * ratio);
    gl.drawArrays(gl.POINTS, 0, count);
  }

  // Where the picture sits: above the words on a phone; beside them on a wide screen, except
  // the mark and the sound, which take the whole width. From the top left, 0..1.
  function spot(shape) {
    if (H > W) return [0.5, 0.36, Math.min(W * 0.40, H * 0.24)];
    if (shape === SHAPES.hand || shape === SHAPES.rings || shape === SHAPES.world) return [0.70, 0.5, Math.min(H * 0.35, W * 0.21)];
    return [0.5, 0.37, Math.min(H * 0.28, W * 0.21)];
  }
  function place(a, b, m) {
    const p = spot(a), q = spot(b), k = smooth(m), at = (i) => p[i] + (q[i] - p[i]) * k;
    return { x: at(0), y: at(1), half: at(2) };
  }

  // Words and picture take turns. Short lines fade before they climb over the picture. A block
  // too tall to read below the picture stays, and the picture steps back until it has passed.
  function words() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    const vh = innerHeight; let dim = 1;
    for (const el of texts) {
      const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) continue;
      const kind = SHAPES[el.closest('[data-light]').dataset.light], [x, y, half] = spot(kind), top = r.top / vh;
      let o;
      if (kind === SHAPES.hole) o = 1 - clamp((scrollY / vh - 0.10) / 0.35);
      else {
        const beside = H <= W && x > 0.5, clear = y + half * 1.12 / H;
        const full = beside ? 0.10 : Math.min(clear, 0.92 - r.height / vh);
        o = clamp((top - full) / 0.14 + 1);
        if (!beside) dim = Math.min(dim, 1 - 0.85 * o * clamp((clear - top) / 0.12));
      }
      if (el.contains(document.activeElement)) o = 1;
      el.style.opacity = o.toFixed(2); el.style.visibility = o < 0.02 ? 'hidden' : '';
    }
    return dim;
  }

  function frame() {
    const dim = words();
    const { a, b, m, rects } = where();
    const A = sections[a], B = sections[b];
    let turn = 0; hi = [1, 1, 1];
    const mk = sections.findIndex((s) => s.kind === 'mark');
    if (mk >= 0) { const r = rects[mk]; turn = smooth((-r.top / Math.max(1, r.height - innerHeight) - 0.62) / 0.24);
      // the part being talked about is the bright one
      const at = (innerHeight * 0.6 - r.top) / (innerHeight * 1.05);
      const near = (n) => smooth(1.5 - Math.abs(at - n - 0.6) * 1.6), all = Math.max(smooth((at - 2.9) * 2), smooth((0.35 - at) * 3));
      hi = [near(0), near(1), near(2)].map((x) => 0.2 + 0.8 * Math.max(x, all)); }
    // The hole goes dark as the reader falls in, and the same light comes back as dust.
    if (A.kind === 'hole' && m < 0.5) {
      const r = rects[a], dive = smooth((-r.top / innerHeight - 0.05) * 1.15);
      drawHole(1 - smooth(m * 2.2), dive);
    } else if (A.kind === 'hole') drawPoints(SHAPES.hole, SHAPES[B.kind], smooth((m - 0.5) * 2), smooth((m - 0.5) * 3) * dim, turn);
    else drawPoints(SHAPES[A.kind], SHAPES[B.kind], m, dim, turn);
    return A.kind === 'hole' && m < 0.5;
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dt = now - last; last = now;
    if (dt > 0 && dt < 200) t += dt / 1000; 
    const heavy = frame();
    if (heavy && dt < 200) { // keep it smooth on any phone: fewer pixels when slow, more when quick
      if (dt > 24) { slow++; quick = 0; } else if (dt < 18) { quick++; slow = Math.max(0, slow - 1); }
      if (slow > 14 && quality > 0.5) { quality = Math.max(0.5, quality * 0.84); slow = 0; quick = -600; }
      if (quick > 240 && quality < 1.25) { quality = Math.min(1.25, quality * 1.12); quick = 0; }
    }
  }
  function run() {
    const want = !still && !held && !document.hidden && !lost;
    if (want && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!want && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  // Paused or still: the picture follows the scroll, and nothing moves by itself.
  let queued = false;
  const once = () => { if (raf || queued || lost) return; queued = true; requestAnimationFrame(() => { queued = false; if (!raf && !lost) frame(); }); };
  addEventListener('scroll', once, { passive: true });
  addEventListener('resize', once);
  document.addEventListener('visibilitychange', run);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; run(); document.documentElement.classList.remove('lit'); });
  canvas.addEventListener('webglcontextrestored', () => { try { build(); lost = false; document.documentElement.classList.add('lit'); once(); run(); } catch { /* the still picture stays */ } });
  if (button && !still) {
    button.hidden = false;
    button.addEventListener('click', () => {
      held = !held; button.setAttribute('aria-pressed', String(held)); run();
    });
  }
  frame(); run();
  return { seek(x) { t = x; held = true; run(); frame(); } };
}

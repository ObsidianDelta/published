// Drives the light behind the front page. One fixed canvas; the section on screen decides
// which picture it shows. Sections say what they want in the markup:
//   data-light="hole | fall | mark | sound | hand | rings | heart | world | out"
// Without WebGL 2, or without this script, the still picture in the page stays. With reduced
// motion asked for, each picture is drawn once and does not move.
import { HOLE_VS, HOLE_FS, POINTS_VS, POINTS_FS, SOFT_FS, FINAL_FS } from './shaders.js';

const SHAPES = { hole: 0, fall: 0, mark: 1, sound: 2, hand: 3, rings: 4, world: 5, heart: 6, out: 7 };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

export function start(canvas, { sections, texts, button, data }) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    }
    ['a', 'reach', 'rest', 'skin', 'land'].forEach((n, i) => gl.bindAttribLocation(p, i, n));
    if (vs === HOLE_VS) gl.bindAttribLocation(p, 0, 'p');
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

  // Light adds up, so it is kept in a format that can hold more than full white where the
  // device has one, and only turned into a picture at the end.
  const deep = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
  function surface(old, w, h) {
    w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
    if (old && old.w === w && old.h === h) return old;
    const tex = old?.tex ?? gl.createTexture(), fb = old?.fb ?? gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (deep) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, w, h, 0, gl.RED, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fb, w, h };
  }
  function into(to) { gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.fb : null); gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height); }

  let hole, points, soft, final, quad, cloud, extra, count, to, have = 0;
  function build() {
    hole = program(HOLE_VS, HOLE_FS); points = program(POINTS_VS, POINTS_FS);
    soft = program(HOLE_VS, SOFT_FS); final = program(HOLE_VS, FINAL_FS);
    to = {}; have = 0;
    quad = gl.createVertexArray(); gl.bindVertexArray(quad);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    count = Math.min(innerWidth, innerHeight) < 600 ? 90000 : 170000;
    const d = new Float32Array(count * 4); for (let i = 0; i < d.length; i++) d[i] = Math.random();
    cloud = gl.createVertexArray(); gl.bindVertexArray(cloud);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    if (raw) fill();
  }

  // The hands and the land (tools/light-data.py writes this file, and its notes give the
  // layout). Until it arrives, or if it never does, every other picture still works.
  let raw = null;
  const HAND = 16000, LAND = 40000, STRIDE = 24;
  function fill() {
    const src = new DataView(raw), dry = new Uint8Array(raw, HAND * 16), places = [];
    for (let i = 0; i < LAND; i++) if (dry[i >> 3] >> (i & 7) & 1) places.push(i);
    const out = new DataView(new ArrayBuffer(count * STRIDE));
    for (let i = 0; i < count; i++) {
      const o = i * STRIDE, h = (i % HAND) * 16;
      for (let k = 0; k < 6; k++) out.setInt16(o + k * 2, src.getInt16(h + k * 2, true), true);
      for (let k = 12; k < 16; k++) out.setUint8(o + k, src.getUint8(h + k));
      out.setInt8(o + 15, src.getUint8(h + 15) ? 127 : 0);
      const n = places[Math.floor(Math.random() * places.length)] + 0.5 + (Math.random() - 0.5) * 0.02;
      const y = 1 - 2 * n / LAND, q = Math.sqrt(1 - y * y), lon = (Math.floor(n) + 0.5) * Math.PI * (3 - Math.sqrt(5));
      [q * Math.sin(lon), y, q * Math.cos(lon)].forEach((v, k) => out.setInt16(o + 16 + k * 2, (v + (Math.random() - 0.5) * 0.012) * 16384, true));
    }
    gl.bindVertexArray(cloud);
    extra ??= gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, extra); gl.bufferData(gl.ARRAY_BUFFER, out.buffer, gl.STATIC_DRAW);
    for (const [at, n, type, norm, off] of [[1, 3, gl.SHORT, false, 0], [2, 3, gl.SHORT, false, 6], [3, 4, gl.BYTE, true, 12], [4, 3, gl.SHORT, false, 16]]) {
      gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, n, type, norm, STRIDE, off);
    }
    have = 1;
  }
  try { build(); } catch (e) { console.warn(e); return null; }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 1, H = 1, t = 20, last = 0, raf = 0, held = false, slow = 0, quick = 0, ratio = 1, lost = false, came = -1;
  let hi = [1, 1, 1];
  // Both follow how fast this device draws.
  let quality = 0.85; // pixels traced per CSS pixel, for the hole
  let detail = 1; // share of the points drawn, and of the pixels they are drawn on
  const finger = { x: 0, y: 0, on: 0, want: 0, lean: [0, 0] };

  function size() {
    W = canvas.clientWidth; H = canvas.clientHeight; ratio = Math.min(devicePixelRatio || 1, 2) * (detail < 0.7 ? 0.75 : 1);
    const w = Math.round(W * ratio), h = Math.round(H * ratio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const q = Math.min(quality, devicePixelRatio || 1);
    to.hole = surface(to.hole, W * q, H * q); to.points = surface(to.points, w, h);
    for (const [n, k] of [['near', 4], ['mid', 8], ['wide', 16], ['far', 32]]) { to[n] = surface(to[n], w / k, h / k); to[n + '2'] = surface(to[n + '2'], w / k, h / k); }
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
    into(to.hole); gl.disable(gl.BLEND); gl.useProgram(hole.p); gl.bindVertexArray(quad);
    const tall = H > W, u = hole.u, [x, y] = spot('hole');
    gl.uniform2f(u.uRes, to.hole.w, to.hole.h); gl.uniform1f(u.uT, t);
    gl.uniform1f(u.uFade, deep ? fade : fade * 0.5); gl.uniform1f(u.uDive, dive); gl.uniform2f(u.uLean, ...finger.lean);
    gl.uniform3f(u.uView, x, 1 - y, (tall ? Math.min(W * 1.02, H * 0.62) : Math.min(W * 0.72, H * 0.86)) * to.hole.w / W);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function drawPoints(A, B, m, fade, turn, drop) {
    into(to.points); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    if (fade <= 0) return; // nothing but the hole on screen
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(points.p); gl.bindVertexArray(cloud);
    const tall = H > W, u = points.u; const { x, y, half } = place(A, B, m);
    gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform1f(u.uT, t); gl.uniform1f(u.uFade, fade);
    gl.uniform1f(u.uMix, m); gl.uniform1i(u.uA, SHAPES[A]); gl.uniform1i(u.uB, SHAPES[B]); gl.uniform1f(u.uTurn, turn);
    gl.uniform3f(u.uHi, ...hi); gl.uniform1f(u.uDrop, drop); gl.uniform1f(u.uHave, have);
    // the Earth comes in over Africa and Europe, whenever the reader gets there
    if (A !== 'world' && B !== 'world') came = -1; else if (came < 0) came = t;
    gl.uniform1f(u.uSpin, (came < 0 ? 0 : t - came) * 0.06 - 0.3);
    gl.uniform1f(u.uScroll, scrollY / H); gl.uniform1f(u.uPx, ratio);
    // the same amount of light whatever the number of points, the size of the picture or the screen
    const lit = (half / 150) ** 1.5 * (90000 / (count * detail)) * (deep ? 1 : 0.5);
    gl.uniform1f(u.uGain, 0.30 * Math.min(2.4, lit) * (tall ? 1 : 1.15));
    gl.uniform1f(u.uGrow, tall ? 0.8 : 1.5);
    gl.uniform3f(u.uC, x, 1 - y, half * ratio);
    gl.uniform3f(u.uP, finger.x * ratio, (H - finger.y) * ratio, finger.on);
    gl.drawArrays(gl.POINTS, 0, Math.round(count * detail)); gl.disable(gl.BLEND);
  }

  // The glow, in four sizes, and then everything together on the page.
  function finish(withHole) {
    gl.bindVertexArray(quad); gl.useProgram(soft.p); const u = soft.u;
    gl.uniform1i(u.uOne, 0); gl.uniform1i(u.uTwo, 1);
    const blur = (out, one, two, sx, sy, cut) => {
      into(out); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, (two ?? one).tex);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, one.tex);
      gl.uniform2f(u.uTo, out.w, out.h); gl.uniform2f(u.uStep, sx / out.w, sy / out.h); gl.uniform1f(u.uBoth, two ? 1 : 0); gl.uniform1f(u.uCut, cut);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    blur(to.near2, to.points, withHole ? to.hole : null, 1, 0, deep ? 0.12 : 0.05); blur(to.near, to.near2, null, 0, 1, 0);
    for (const [from, n] of [['near', 'mid'], ['mid', 'wide'], ['wide', 'far']]) { blur(to[n + '2'], to[from], null, 1, 0, 0); blur(to[n], to[n + '2'], null, 0, 1, 0); }
    into(null); gl.useProgram(final.p); const v = final.u;
    [['uHole', to.hole], ['uPoints', to.points], ['uNear', to.near], ['uMid', to.mid], ['uWide', to.wide], ['uFar', to.far]].forEach(([n, s], i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, s.tex); gl.uniform1i(v[n], i);
    });
    gl.uniform2f(v.uRes, canvas.width, canvas.height); gl.uniform1f(v.uT, t); gl.uniform1f(v.uK, deep ? 1.25 : 2.5); gl.uniform1f(v.uHoleOn, withHole ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // Where the picture sits: above the words on a phone; beside them on a wide screen, except
  // the ones that take the whole width. From the top left, 0..1, and half its size.
  const BESIDE = ['rings', 'world', 'heart'];
  function spot(kind) {
    if (kind === 'hole') return H > W ? [0.5, 0.31, Math.min(W * 0.40, H * 0.24)] : [0.5, 0.29, Math.min(H * 0.28, W * 0.21)];
    if (H > W) return [0.5, 0.36, Math.min(W * 0.40, H * 0.24)];
    if (BESIDE.includes(kind)) return [0.70, 0.5, Math.min(H * 0.35, W * 0.21)];
    if (kind === 'hand') return [0.5, 0.36, Math.min(H * 0.42, W * 0.25)];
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
      const kind = el.closest('[data-light]').dataset.light, [x, y, half] = spot(kind), top = r.top / vh;
      let o;
      if (kind === 'hole') o = 1 - clamp((scrollY / vh - 0.10) / 0.35);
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
    // The reader falls into the hole and through it: its light opens into the fall, and the
    // bright point at the end of the fall is the dot of the mark.
    const first = rects[0], end = rects[1];
    const dive = smooth((-first.top / innerHeight - 0.05) * 1.15);
    const drop = end ? clamp((innerHeight - end.top) / (end.height + innerHeight * 0.2)) : 0;
    const holeFade = A.kind === 'hole' ? 1 - smooth((m - 0.15) / 0.7) : 0;
    const withHole = holeFade > 0.004, fade = A.kind === 'hole' ? smooth((m - 0.05) / 0.6) : dim;
    size();
    if (withHole) drawHole(holeFade, dive);
    drawPoints(A.kind, B.kind, m, fade, turn, drop);
    finish(withHole);
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dt = now - last; last = now;
    if (dt > 0 && dt < 200) t += dt / 1000; 
    const ease = 1 - Math.exp(-Math.min(dt, 100) / 260);
    finger.on += (finger.want - finger.on) * ease; finger.want *= 0.985;
    [finger.x / W, finger.y / H].forEach((v, k) => { finger.lean[k] += ((v * 2 - 1) * finger.on - finger.lean[k]) * ease; });
    frame();
    if (dt < 200) { // keep it smooth on any phone: less to draw when slow, more when quick
      if (dt > 24) { slow++; quick = 0; } else if (dt < 18) { quick++; slow = Math.max(0, slow - 1); }
      if (slow > 14) {
        if (scrollY < innerHeight) quality = Math.max(0.5, quality * 0.84); else detail = Math.max(0.35, detail * 0.8);
        slow = 0; quick = -600;
      }
      if (quick > 240) { quality = Math.min(1.25, quality * 1.12); detail = Math.min(1, detail * 1.15); quick = 0; }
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
  const touch = (e) => { finger.x = e.clientX; finger.y = e.clientY; finger.want = 1; };
  addEventListener('pointermove', touch, { passive: true }); addEventListener('pointerdown', touch, { passive: true });
  document.addEventListener('touchmove', (e) => touch(e.touches[0]), { passive: true });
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
  const ready = !data ? Promise.resolve() : fetch(data).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((b) => { if (b.byteLength !== HAND * 16 + LAND / 8) throw new Error('size'); raw = b; if (!lost) { fill(); once(); } })
    .catch((e) => console.warn('light: no hands or land', e));
  return { ready, seek(x) { t = x; held = true; run(); frame(); } };
}

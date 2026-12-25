// Obsidian Delta, the moving pictures (2026-12-25).
//
// One small engine, shared by every page:
//   1. THE MARK AS A BLACK HOLE. A fragment shader bends light around the mark: three streams
//      (web, telephone, agents) wind into one disc and leave as one beam. The home page's first
//      screen uses it large; the picture bands on the other pages use it as a horizon.
//   2. A quiet sky of stars behind every page.
//   3. Parts of the page that rise into place as they are scrolled to, and cards that catch
//      the light under a pointer.
//
// Rules it keeps:
//   - Nothing here writes or changes a word on the page. Pictures only.
//   - No script, no WebGL, or a lost context: the still pictures already in the page stay.
//   - A visitor who asks for reduced motion gets one still frame and nothing that moves.
//   - It only draws what is on screen, and it lowers its own resolution on a slow device.
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var SMALL = Math.min(window.innerWidth || 800, window.innerHeight || 800) < 700;

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    'precision highp float;',
    'uniform vec2 uRes;uniform vec2 uC;uniform float uS;uniform float uT;uniform float uInc;uniform float uJet;uniform float uOut;uniform float uRoll;',
    'const float RIN=2.6;',
    'const vec3 GOLD=vec3(.95,.76,.31);const vec3 RED=vec3(.93,.34,.25);const vec3 ORANGE=vec3(.91,.52,.16);const vec3 HOT=vec3(1.,.80,.50);',
    'float hash(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}',
    // value noise that repeats every `per` cells along x, so the disc has no seam
    'float pn(vec2 q,float per){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);float x0=mod(i.x,per),x1=mod(i.x+1.,per);',
    ' return mix(mix(hash(vec2(x0,i.y)),hash(vec2(x1,i.y)),f.x),mix(hash(vec2(x0,i.y+1.)),hash(vec2(x1,i.y+1.)),f.x),f.y);}',
    'vec3 arm(float k){k=fract(k)*3.;vec3 c=GOLD*max(0.,1.-abs(k-.5)*1.6)+RED*max(0.,1.-abs(k-1.5)*1.6)+ORANGE*max(0.,1.-abs(k-2.5)*1.6);',
    ' c+=ORANGE*max(0.,1.-abs(k+.5)*1.6)+GOLD*max(0.,1.-abs(k-3.5)*1.6);return c;}',
    'vec4 disc(vec3 h){float r=length(h.xz);if(r<RIN||r>uOut)return vec4(0.);',
    ' float u=atan(h.z,h.x)/6.2831853+.5;float lr=log(r);float sp=u+.30*lr;',
    ' float a=pn(vec2((sp-uT*.021)*36.,r*1.9),36.);float b=pn(vec2((sp-uT*.034)*72.,r*3.7+9.),72.);float c=pn(vec2((u+.55*lr-uT*.012)*9.,r*.6),9.);',
    ' float st=a*.5+b*.3+c*.45;st=st*st;',
    ' float far=smoothstep(RIN+.6,uOut*.62,r);',                     // 0 near the hole, 1 far out
    ' float k=u+.52*lr-uT*.009;float lane=abs(sin(fract(k)*3.*3.14159265));',
    ' float dens=mix(1.,pow(lane,.8),far);',                         // far out: three separate streams
    ' float hot=1.-smoothstep(RIN,RIN+5.,r);',
    ' vec3 col=mix(arm(k),HOT,hot*.8);',
    ' float lum=(.20+1.25*hot*hot+.5*(1.-far))*(.20+2.4*st)*dens;',
    ' lum*=smoothstep(RIN,RIN+.5,r)*(1.-smoothstep(uOut*.55,uOut,r));',
    ' lum*=1.+.62*sin((u-.5)*6.2831853);',                           // the side coming toward us is brighter
    ' return vec4(col*lum,clamp(lum*.85,0.,1.));}',
    'vec3 sky(vec3 d){vec2 q=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*64.;vec2 i=floor(q),f=fract(q)-.5;float hsh=hash(i);',
    ' float s=step(.955,hsh)*smoothstep(.16,0.,length(f+vec2(hash(i+3.1)-.5,hash(i+7.7)-.5)*.5));',
    ' s*=.55+.45*sin(uT*(.6+hsh*2.)+hsh*40.);return vec3(1.,.93,.84)*s*.8;}',
    'void main(){',
    ' vec2 uv=(gl_FragCoord.xy-uC)/uS;float cr=cos(uRoll),sr=sin(uRoll);uv=vec2(uv.x*cr-uv.y*sr,uv.x*sr+uv.y*cr);',
    ' float D=26.;vec3 ro=D*vec3(0.,sin(uInc),-cos(uInc));vec3 fw=normalize(-ro);vec3 rt=vec3(1.,0.,0.);vec3 up=cross(fw,rt);',
    ' vec3 v=normalize(fw*D+rt*uv.x-up*uv.y);vec3 pos=ro;',
    ' vec3 hv=cross(pos,v);float h2=dot(hv,hv);',
    ' vec3 col=vec3(0.);float tr=1.;float jet=0.;float fell=0.;',
    ' for(int i=0;i<64;i++){',
    '  float r=length(pos);',
    '  if(r<1.02){fell=1.;break;}',
    '  if(r>D+6.)break;',
    '  float dt=clamp(.17*(r-.6),.05,2.2);',
    '  vec3 np=pos+v*dt;',
    '  v=normalize(v-1.5*h2*pos/(r*r*r*r*r)*dt);',
    '  if(pos.y*np.y<0.){float f=pos.y/(pos.y-np.y);vec4 dc=disc(mix(pos,np,f));col+=dc.rgb*tr;tr*=1.-dc.a;}',
    '  float ay=abs(np.y);float w=.035+.0045*ay*ay;float d2=dot(np.xz,np.xz);',
    '  jet+=dt*(exp(-d2/w)+2.2*exp(-d2/(w*.07)))*exp(-ay*.085)*(np.y<0.?1.:.5)*(.75+.5*pn(vec2(ay*1.3-uT*2.2,3.),64.))*step(1.3,ay)*tr;',
    '  pos=np;if(tr<.02)break;',
    ' }',
    ' if(fell<.5)col+=sky(v)*tr;',
    ' col+=vec3(1.,.84,.56)*jet*uJet*1.1;',
    ' float glow=exp(-length(uv)*.22);col+=ORANGE*glow*.05;',
    ' col=1.-exp(-col*1.5);',
    ' vec2 e=gl_FragCoord.xy/uRes;float vg=smoothstep(0.,.10,e.x)*smoothstep(0.,.10,1.-e.x)*smoothstep(0.,.07,e.y)*smoothstep(0.,.05,1.-e.y);',
    ' col*=vg;col+=(hash(gl_FragCoord.xy+fract(uT))-.5)/255.;',
    // premultiplied: empty sky is see-through, so the page's own stars show; the hole itself is solid
    ' float al=clamp(max(max(col.r,max(col.g,col.b))*1.6,fell*vg),0.,1.);',
    ' gl_FragColor=vec4(max(col,0.),al);}'
  ].join('\n');

  // Mount the picture on a canvas. `where(w, h)` says where the mark sits and how large it is.
  function mount(cv, box, where, opts) {
    var gl = null;
    try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false }); } catch (e) {}
    if (!gl) return null;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['uRes', 'uC', 'uS', 'uT', 'uInc', 'uJet', 'uOut', 'uRoll'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    // share of CSS pixels drawn; lowered if the device is slow
    var q = SMALL ? Math.min(dpr, 2) * 0.62 : Math.min(dpr, 1.5) * 0.85;
    var W = 0, H = 0, cw = 0, ch = 0, running = false, seen = true, held = false, dead = false, raf = 0;
    var t0 = (opts.seed || 0) * 37.0, last = 0, slow = 0, frames = 0;
    function size() {
      var r = box.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cw = Math.max(2, Math.round(W * q)); ch = Math.max(2, Math.round(H * q));
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      gl.viewport(0, 0, cw, ch);
    }
    function draw(t) {
      var g = where(W, H);
      gl.uniform2f(U.uRes, cw, ch);
      gl.uniform2f(U.uC, g.x * q, (H - g.y) * q);
      gl.uniform1f(U.uS, g.unit * q);
      gl.uniform1f(U.uT, t);
      gl.uniform1f(U.uInc, g.inc); gl.uniform1f(U.uJet, g.jet); gl.uniform1f(U.uOut, g.out); gl.uniform1f(U.uRoll, g.roll || 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop(now) {
      if (!running) return;
      var dt = last ? now - last : 16; last = now;
      if (dt < 200) {
        t0 += Math.min(dt, 50) / 1000;
        // a slow device: draw fewer pixels rather than drop frames
        frames++; if (dt > 26) slow++;
        if (frames >= 40) { if (slow > 22 && q > 0.4) { q *= 0.8; size(); } frames = 0; slow = 0; }
      }
      draw(t0);
      raf = requestAnimationFrame(loop);
    }
    function set() {
      var want = !dead && seen && !doc.hidden && !held && !REDUCE;
      if (want && !running) { running = true; last = 0; raf = requestAnimationFrame(loop); }
      else if (!want && running) { running = false; cancelAnimationFrame(raf); }
    }
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); dead = true; set(); box.classList.remove('is-live'); box.classList.remove('epic-live'); });
    size(); draw(t0 + 40);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; set(); }, { rootMargin: '60px' }).observe(box);
    doc.addEventListener('visibilitychange', set);
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); if (!running) draw(t0 + 40); }, 120); });
    t0 += 40;
    set();
    return { hold: function (v) { held = v; set(); } };
  }

  // 1a. The home page's first screen. Called by the page's own script; true = "I have it".
  function hero(box, cv) {
    var logo = doc.getElementById('heroLogo');
    var m = mount(cv, box, function (w, h) {
      var lr = logo ? logo.getBoundingClientRect().width / 2 : 60;
      return { x: w / 2, y: h * 0.44, unit: lr / 2.6, inc: 0.165, jet: 1, out: Math.max(15, Math.min(30, (w * 0.56) / (lr / 2.6))), roll: -0.10 };
    }, { seed: 0 });
    if (!m) return false;
    box.classList.add('is-live'); box.classList.add('epic-live');
    var btn = doc.getElementById('jetPause');
    if (btn && !REDUCE) {
      var held = false; btn.hidden = false;
      btn.addEventListener('click', function () {
        held = !held; btn.setAttribute('aria-pressed', held ? 'true' : 'false'); btn.textContent = held ? 'Play' : 'Pause';
        root.classList.toggle('od-still', held); m.hold(held);
        for (var i = 0; i < bands.length; i++) bands[i].hold(held);
      });
    }
    return true;
  }

  // 1b. Picture bands: the still ribbons stay in the page; where the shader runs it is laid over them.
  var bands = [];
  function band(svg, n) {
    var wrap = svg.parentNode;
    if (!wrap || svg.getAttribute('data-epic')) return;
    svg.setAttribute('data-epic', '1');
    var holder = doc.createElement('div'); holder.className = 'epic-band'; holder.setAttribute('aria-hidden', 'true');
    var cv = doc.createElement('canvas'); holder.appendChild(cv);
    wrap.insertBefore(holder, svg); holder.appendChild(svg);
    // the mark's own place in the still picture, so the two line up
    var vb = (svg.getAttribute('viewBox') || '0 0 1200 240').split(/\s+/).map(Number);
    var ring = svg.querySelector('circle[r="46"]');
    var mark = doc.createElement('img'); mark.className = 'epic-mark'; mark.alt = ''; mark.src = '/logo-flat.png'; holder.appendChild(mark);
    var px = -1, pu = -1;
    var mx = ring ? Number(ring.getAttribute('cx')) : vb[2] * 0.3;
    var m = mount(cv, holder, function (w, h) {
      var sc = Math.max(w / vb[2], h / vb[3]);                      // xMinYMid slice
      var x = Math.min(mx * sc, w * 0.5), unit = Math.max(7, h * 0.058);
      if (x !== px || unit !== pu) { px = x; pu = unit; mark.style.cssText = 'left:' + x + 'px;top:' + h * 0.5 + 'px;width:' + unit * 4.6 + 'px;height:' + unit * 4.6 + 'px'; }
      return { x: x, y: h * 0.5, unit: unit, inc: 0.105, jet: 0, out: 30, roll: 0.045 * (n % 2 ? -1 : 1) };
    }, { seed: n + 1 });
    if (!m) { wrap.insertBefore(svg, holder); wrap.removeChild(holder); return; }
    holder.classList.add('epic-live');
    bands.push(m);
  }

  // 2. Stars behind the page: drawn once onto one fixed canvas.
  function stars() {
    var cv = doc.createElement('canvas'); cv.className = 'epic-sky'; cv.setAttribute('aria-hidden', 'true');
    var w = Math.min(1600, Math.max(360, window.innerWidth)), h = Math.min(1400, Math.max(640, window.innerHeight));
    cv.width = w; cv.height = h;
    var c = cv.getContext && cv.getContext('2d'); if (!c) return;
    var n = Math.round(w * h / 5200), i, x, y, r, a, s = 7;
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    for (i = 0; i < n; i++) {
      x = rnd() * w; y = rnd() * h; r = rnd(); a = 0.10 + rnd() * 0.5;
      c.fillStyle = r > 0.93 ? 'rgba(246,179,106,' + a + ')' : r > 0.86 ? 'rgba(238,106,85,' + a * 0.8 + ')' : 'rgba(250,244,232,' + a * 0.7 + ')';
      r = r > 0.97 ? 1.3 : 0.4 + rnd() * 0.5;
      c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill();
    }
    doc.body.insertBefore(cv, doc.body.firstChild);
  }

  // 3. Rise into place, and light under the pointer.
  function reveal() {
    if (REDUCE || !('IntersectionObserver' in window)) return;
    var sel = '.sec > .shell > *, .feature__inner > *, .fold__body > *, main > .shell > *, main > section > .shell > *, article > *, .cards > *, .start > *, .watch > *, .spine > *, .tiers > *, .steps > *, .else > *';
    var nodes = doc.querySelectorAll(sel), vh = window.innerHeight, list = [], i, n, r;
    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];
      if (n.closest('.hero, .strip, .footer, details:not([open])') || n.matches('details, script, style')) continue;
      r = n.getBoundingClientRect();
      if (r.top < vh * 0.92 || !r.height) continue;                 // already on screen: leave it alone
      n.classList.add('epic-rise'); list.push(n);
    }
    var io = new IntersectionObserver(function (es) {
      for (var k = 0; k < es.length; k++) if (es[k].isIntersecting) { es[k].target.classList.add('epic-in'); io.unobserve(es[k].target); }
    }, { rootMargin: '0px 0px -6% 0px' });
    for (i = 0; i < list.length; i++) io.observe(list[i]);
    // never leave anything hidden: a jump link, find-in-page or a slow observer still shows it
    window.addEventListener('hashchange', function () { for (var k = 0; k < list.length; k++) list[k].classList.add('epic-in'); });
    doc.addEventListener('toggle', function () { for (var k = 0; k < list.length; k++) if (list[k].getBoundingClientRect().top < window.innerHeight) list[k].classList.add('epic-in'); }, true);
  }
  function light() {
    if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    doc.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.card, .start a, .tier, .else__group, .watch figure');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // 4. The one beam, carried down the page: a thin line across the top that fills as you read.
  function beam() {
    var b = doc.createElement('div'); b.className = 'epic-beam'; b.setAttribute('aria-hidden', 'true'); doc.body.appendChild(b);
    var due = false;
    function go() { due = false; var max = root.scrollHeight - window.innerHeight; b.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ')'; }
    window.addEventListener('scroll', function () { if (!due) { due = true; requestAnimationFrame(go); } }, { passive: true });
    go();
  }

  function page() {
    root.classList.add('epic');
    stars(); beam();
    var svgs = doc.querySelectorAll('svg.art-band');
    for (var i = 0; i < svgs.length && i < 3; i++) band(svgs[i], i);
    reveal(); light();
  }
  window.odEpic = { hero: hero };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', page); else page();
})();

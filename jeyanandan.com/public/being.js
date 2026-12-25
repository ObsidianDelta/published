// The living picture behind the home page (2026-12-25).
//
// "I'm a Being that just happens to be human", after Leonardo's Vitruvian drawing: a human figure
// in a circle and a square, arms level and arms raised at once, palms to the viewer. Threads of
// light in Jason's three colours (maroon, navy blue, army green) run in from everywhere and
// gather into him; pulses run out from the heart to the palms and feet. Scrolling moves the
// camera: every [data-view] section names one of the VIEWS below.
//
// Plain WebGL2, no library. The figure is /assets/being.bin (built by tools/build_being.py from
// MakeHuman's CC0 base mesh). It stops in a hidden tab and when paused, and lowers its own
// resolution on a slow phone. Reduced motion gets one still frame behind the first screen only.
// Without WebGL2 a picture stands in (/assets/being.jpg). In both of those the page has the class
// `flat`, and every section stands on its own colour.
(function () {
  var root = document.documentElement, box = document.getElementById('being'), cv = document.getElementById('beingCanvas'), btn = document.getElementById('beingPause');
  if (!box || !cv) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gl = cv.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) { root.classList.add('flat'); return; }
  if (still) root.classList.add('flat');

  // at: what the camera looks at (the figure stands 1 high, feet at 0, facing +z). yaw, pitch: from
  // where, in radians. w, h: how much of the world must fit across and down. x, y: where that point
  // sits on the screen, 0..1 (tall screens), X, Y (wide screens). fan: the other arms and legs.
  // geo: circle and square. arm: the three great rings. ring: the ring round the heart. sky: tint.
  var VIEWS = {
    hero:    { at: [0, .56, 0],     yaw: 0,    pitch: 0,    w: 1.34, h: 1.95, H: 1.42, x: .5, y: .49, X: .70, Y: .46, fan: 1,  geo: 1,  arm: 1,  ring: 0, sky: [1, 1, 1] },
    palm:    { at: [-.45, .825, .03], yaw: .42, pitch: -.05, w: .40, h: .60,  H: .42, x: .5, y: .24, X: .74, Y: .50, fan: .5, geo: .5, arm: .5, ring: 0, sky: [1.9, .3, .1] },
    heart:   { at: [0, .735, .06],  yaw: -.32, pitch: .06,  w: .46, h: .60,  H: .52, x: .5, y: .24, X: .25, Y: .48, fan: .15, geo: .2, arm: .3, ring: 1, sky: [.2, .3, 2.6] },
    rings:   { at: [0, .55, 0],     yaw: .75,  pitch: .32,  w: 2.0, h: 3.0,  H: 2.1, x: .5, y: .45, X: .60, Y: .5,  fan: .6, geo: .9, arm: 1.5, ring: 0, sky: [1, 1, 1] },
    mind:    { at: [0, .90, .02],  yaw: .95, pitch: .02,  w: .42, h: .58,  H: .46, x: .5, y: .24, X: .74, Y: .5,  fan: .3, geo: .3, arm: .6, ring: 0, sky: [.2, 2.0, .2] },
    above:   { at: [0, .6, 0],      yaw: -.6,  pitch: .75,  w: 1.6, h: 2.6,  H: 1.9, x: .5, y: .5,  X: .7, Y: .5,  fan: .8, geo: 1,  arm: 1,  ring: 0, sky: [1, 1, 1] },
    coda:    { at: [0, .56, 0],     yaw: 0,    pitch: -.12, w: 1.42, h: 2.0, H: 2.0, x: .5, y: .37, X: .5, Y: .35, fan: 1.6, geo: 1.2, arm: 1.2, ring: 0, sky: [1.3, 1.3, 1.3] }
  };
  var FOV = Math.tan(.5 * .62);

  var N1 = 'float h1p(float i,float m){return fract(sin(mod(i,m))*43758.5453);}float np(float x,float m){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1p(i,m),h1p(i+1.,m),f);}' + 'float h1(float n){return fract(sin(n)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}';
  var TRI = 'const vec3 MAR=vec3(1.,.16,.30),NAV=vec3(.20,.42,1.),ARM=vec3(.58,.74,.24),LIL=vec3(.73,.55,1.);';
  var FS = '#version 300 es\nprecision highp float;' + TRI + N1;
  var VS = '#version 300 es\nprecision highp float;' + TRI + N1;

  // 1. the sky: light behind him, rays, his colours
  var SKY = [VS + 'in vec2 a;void main(){gl_Position=vec4(a,.9999,1.);}',
    FS + 'uniform vec2 uC;uniform float uS,uT,uIn;uniform vec3 uSky;out vec4 o;void main(){vec2 q=(gl_FragCoord.xy-uC)/uS;float d=length(q),a=atan(q.y,q.x)/6.28319+.5;' +
    'float r=np(a*44.+uT*.10,44.)*np(a*107.-uT*.15+40.,107.),r2=np(a*195.+uT*.07+9.,195.)*np(a*31.-uT*.05+3.,31.);' +
    'vec3 c=vec3(.019,.022,.055);' +
    'c+=vec3(.15,.065,.38)*exp(-d*2.0)+vec3(.40,.24,.82)*exp(-d*3.6)*.55+vec3(.80,.66,1.)*exp(-d*d*16.)*.5;' +
    'vec3 s=vec3(.50,.035,.115)*uSky.x*smoothstep(-.25,1.,-q.x/(d+.2))+vec3(.06,.18,.66)*uSky.y*smoothstep(-.25,1.,q.x/(d+.2))+vec3(.25,.32,.07)*uSky.z*smoothstep(.0,1.,abs(q.y)/(d+.2));' +
    'float far=smoothstep(.12,.9,d);c+=s*far*exp(-d*.75)*(.16+.95*r+.4*r2);' +
    'c+=mix(vec3(.55,.36,1.),s*1.3+.05,far)*(r+.35*r2)*exp(-d*1.5)*.62*smoothstep(.03,.4,d);' +
    'c*=.25+.75*uIn;c+=(h1(dot(gl_FragCoord.xy,vec2(12.98,78.23)))-.5)/150.;o=vec4(c,1.);}'];

  // 2. the threads running in. aA: angle, radius, colour, seed. aB: place on the thread, jitter
  var THR = [VS + 'in vec4 aA;in vec2 aB;uniform vec2 uRes,uC,uLook;uniform float uS,uT,uIn,uPx;out vec4 v;void main(){' +
    'float s=fract(aB.x+uT*(.016+.006*aA.w)),z=mix(11.,.36,pow(1.-s,1.7));' +
    'float a=aA.x+.6*sin(z*.33+aA.z*2.1+uT*.05)*smoothstep(7.,1.2,z)+.05*sin(z*1.7+aA.w*6.3)*smoothstep(5.,1.5,z);' +
    'float r=aA.y*(1.+.18*sin(z*.9+aA.w*9.+uT*.12)*smoothstep(8.,2.,z));vec2 p=vec2(cos(a),sin(a))*r/z*1.5+uLook*(.16/z);' +
    'gl_Position=vec4((uC+p*uS)/uRes*2.-1.,.9998,1.);gl_PointSize=clamp(uPx*(1.6+4.4/z)*(.75+.7*aB.y),1.6,uPx*13.);' +
    'vec3 m=aA.z<.5?MAR:(aA.z<1.5?NAV:ARM);float home=smoothstep(2.6,8.5,z);' +
    'v=vec4(mix(m,LIL,home),smoothstep(.36,1.,z)*(1.-smoothstep(9.,11.,z))*(.5+.8*aB.y*aB.y)*mix(1.2,.3,home)*(.3+.7*uIn));}',
    FS + 'in vec4 v;uniform float uDim;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);o=vec4(v.rgb*v.a*uDim*(exp(-d*4.5)+.5*exp(-d*22.)),1.);}'];

  // 3. the figure. uM: 0 = arms level, 1 = arms raised. uGhost 0 = solid, >0 = a figure of light
  var FIGV = 'in vec4 aP;in vec4 aQ;in vec3 aN;in vec3 aO;uniform mat4 uV;uniform float uM,uT;' +
    'vec3 pos(){vec3 p=mix(aP.xyz,aQ.xyz,uM)/20000.;float b=sin(uT*1.1);p+=normalize(aN+1e-4)*b*.0016*exp(-pow((p.y-.76)*9.,2.))*step(abs(p.x),.2);return p;}';
  var FIG = [VS + FIGV + 'out vec3 n,w;out float D;void main(){vec3 p=pos();w=p;n=mix(aN,aO,uM);D=aP.w/20000.;gl_Position=uV*vec4(p,1.);}',
    FS + 'in vec3 n,w;in float D;uniform vec3 uEye;uniform float uT,uGhost,uIn;out vec4 o;void main(){vec3 N=normalize(n),E=normalize(uEye-w);' +
    'float f=1.-max(dot(N,E),0.);vec3 side=mix(MAR,NAV,smoothstep(-.35,.35,N.x*.6+w.x*.8));' +
    'if(uGhost>0.){float e=pow(f,2.4);o=vec4((mix(LIL,side,.55)*e*1.75+LIL*.03)*uGhost,1.);return;}' +
    // rings of equal distance from the heart, and the pulse that travels along them
    'float k=D*120.,fw=fwidth(k),ln=1.-smoothstep(.15,1.1,abs(fract(k)-.5)/max(fw,.001));ln*=1.-smoothstep(.28,.8,fw);' +
    'float ph=fract(D*1.05-uT*.17),pulse=exp(-ph*7.)+exp(-(1.-ph)*40.);' +
    'vec3 c=vec3(.010,.010,.030);' +
    'c+=MAR*pow(max(dot(N,normalize(vec3(-1.,.25,-.12))),0.),2.2)*.62+NAV*pow(max(dot(N,normalize(vec3(1.,.2,-.12))),0.),2.2)*.75+ARM*pow(max(dot(N,normalize(vec3(0.,1.,-.05))),0.),3.)*.42;' +
    'c+=LIL*pow(f,2.8)*1.2;vec3 pm=vec3(abs(w.x)-.452,w.y-.822,(w.z-.03)*.6);c+=mix(LIL,vec3(1.,.92,.95),.4)*exp(-dot(pm,pm)*900.)*(.5+.5*exp(-7.*fract(.5-uT*.17)))*.95;' +
    'c+=mix(LIL,side,smoothstep(.05,.5,D)*.55)*ln*(.10+.95*pulse)*(1.-.5*f)*(1.-.55*smoothstep(.865,.90,w.y)*step(abs(w.x),.1));' +
    'c+=vec3(.45,.30,.95)*pulse*.075+vec3(.95,.86,1.)*exp(-D*D*2800.)*1.25+vec3(.52,.32,1.)*exp(-D*17.)*.6;' +
    'o=vec4(c*uIn,1.);}'];
  // the light he is gathered from: one point for each corner of the figure
  var DUST = [VS + FIGV + 'uniform float uIn,uPx;out vec4 v;void main(){float s=h1(float(gl_VertexID)),s2=h1(float(gl_VertexID)*1.7+3.);vec3 p=pos();' +
    'float g=smoothstep(s*.45,s*.45+.55,uIn),a=(1.-g)*(4.+3.*s),r=(1.-g)*(1.2+2.6*s2);p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;p+=vec3(cos(s*40.),sin(s2*40.),-.6+s)*r;' +
    'p+=normalize(aN+1e-4)*.004*sin(uT*.8+s*50.);gl_Position=uV*vec4(p,1.);gl_Position.z-=.0008*gl_Position.w;' +
    'float tw=pow(.5+.5*sin(uT*1.3+s*90.),6.);gl_PointSize=uPx*(1.8+2.2*s2);vec3 m=s<.34?MAR:(s<.67?NAV:ARM);' +
    'v=vec4(mix(m,LIL,.35+.5*g),mix(.9,tw*.30*step(.62,s2),smoothstep(.8,1.,uIn)));}', THR[1]];

  // 4. lines: circle, square, measure, the great rings
  var LIN = [VS + 'in vec4 aL;in vec4 aK;uniform mat4 uV;uniform float uT,uIn;uniform vec4 uG;uniform float uPx;out vec4 v;void main(){vec3 p=aL.xyz;float b=1.;' +
    // aL.w: 0 drawing, 1..3 a great ring, 4 the ring round the heart
    'if(aL.w>.5&&aL.w<3.5){float i=aL.w,t=uT*(.11+.03*i)+i*2.1;vec3 q=p;float c=cos(t),s=sin(t);q.yz=mat2(c,s,-s,c)*q.yz;float u=i*1.05+uT*.05;q.xy=mat2(cos(u),sin(u),-sin(u),cos(u))*q.xy;p=q*(.80+.075*i)+vec3(0.,.56,0.);}' +
    'if(aL.w>3.5){float t=.35*sin(uT*.5);p.xz=mat2(cos(t),sin(t),-sin(t),cos(t))*p.xz;p+=vec3(0.,.735,.10);}' +
    'float on=aL.w<.5?uG.x:(aL.w<3.5?uG.y:uG.z);b=smoothstep(0.,.12,uIn*1.12-aK.x);float run=exp(-9.*fract(aK.x-uT*.045+aK.y*.33));' +
    'gl_Position=uV*vec4(p,1.);gl_PointSize=uPx*(1.6+3.6*run)*(aL.w<.5?.9:1.15);' +
    'vec3 m=aL.w<.5||aL.w>3.5?mix(LIL,vec3(1.),.35):(aL.w<1.5?MAR:(aL.w<2.5?NAV:ARM));v=vec4(mix(m,vec3(1.),run*.45),on*b*aK.z*(.34+1.3*run));}',
    FS + 'in vec4 v;uniform float uDim;out vec4 o;void main(){o=vec4(v.rgb*v.a*uDim,1.);}'];
  var LPT = [LIN[0], THR[1]];

  function prog(s) {
    var p = gl.createProgram();
    [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach(function (k, i) { var x = gl.createShader(k); gl.shaderSource(x, s[i]); gl.compileShader(x); gl.attachShader(p, x); p['s' + i] = x; });
    ['a', 'aA', 'aB', 'aP', 'aQ', 'aN', 'aO', 'aL', 'aK'].forEach(function (n) { gl.bindAttribLocation(p, { a: 0, aA: 0, aB: 1, aP: 0, aQ: 1, aN: 2, aO: 3, aL: 0, aK: 1 }[n], n); });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getShaderInfoLog(p.s0), gl.getShaderInfoLog(p.s1), gl.getProgramInfoLog(p)); return null; }
    p.u = {}; for (var i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { var n = gl.getActiveUniform(p, i).name; p.u[n] = gl.getUniformLocation(p, n); }
    return p;
  }
  var P = { sky: prog(SKY), thr: prog(THR), fig: prog(FIG), dust: prog(DUST), lin: prog(LIN), lpt: prog(LPT) };
  for (var pk in P) if (!P[pk]) { root.classList.add('flat'); return; }
  function vao(list, idx) { // list: [data, [[loc, size, type, stride, offset, norm]...]]
    var o = gl.createVertexArray(); gl.bindVertexArray(o);
    list.forEach(function (l) { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, l[0], gl.STATIC_DRAW); l[1].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], a[2], !!a[5], a[3], a[4]); }); });
    if (idx) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); }
    gl.bindVertexArray(null); return o;
  }
  var FL = gl.FLOAT, seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var skyV = vao([[new Float32Array([-1, -1, 3, -1, -1, 3]), [[0, 2, FL, 0, 0]]]]);
  var td = [];
  [[2.62, 0], [.62, 1], [4.35, 2], [5.55, 0], [3.55, 1], [1.62, 2]].forEach(function (rb) {
    for (var i = 0; i < 17; i++) { var a = rb[0] + (i / 17 - .5) * .7, r = .62 + .5 * i / 17 + rnd() * .1, w = rnd(); for (var j = 0; j < 180; j++) td.push(a, r, rb[1], w, (j + rnd() * .5) / 180, rnd()); }
  });
  var thrN = td.length / 6, thrV = vao([[new Float32Array(td), [[0, 4, FL, 24, 0], [1, 2, FL, 24, 16]]]]);

  // the drawing: one line strip after another, as separate segments
  var ld = [];
  function strip(n, f, kind, group, alpha) { for (var i = 0; i < n; i++) [i, i + 1].forEach(function (k) { var p = f(k / n); ld.push(p[0], p[1], p[2], kind, k / n, group, alpha, 0); }); }
  // Leonardo's circle: its centre is the navel, it touches the feet and the raised hands. The square stands on the same line, one height wide.
  var CR = .608, CY = .612 - .004, SQ = .508;
  function circ(r, y, z) { return function (t) { var a = t * 6.28319 - 1.5708; return [Math.cos(a) * r, y + Math.sin(a) * r, z]; }; }
  function seg(a, b) { return function (t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }; }
  function sq(t) { var u = t * 4, i = Math.min(3, Math.floor(u)), f = u - i, c = [[-SQ, 0], [SQ, 0], [SQ, SQ * 2], [-SQ, SQ * 2], [-SQ, 0]]; return [c[i][0] + (c[i + 1][0] - c[i][0]) * f, c[i][1] + (c[i + 1][1] - c[i][1]) * f, 0]; }
  strip(420, circ(CR, CY, 0), 0, 0, 1); strip(420, circ(CR + .012, CY, 0), 0, 1, .4); strip(400, sq, 0, 2, .9);
  for (var tk = 0; tk < 144; tk++) { var ta = tk / 144 * 6.28319, tl = tk % 12 ? (tk % 4 ? .010 : .018) : .034; strip(1, seg([Math.cos(ta) * (CR + .012), CY + Math.sin(ta) * (CR + .012), 0], [Math.cos(ta) * (CR + .012 + tl), CY + Math.sin(ta) * (CR + .012 + tl), 0]), 0, tk / 48, .7); }
  for (tk = 0; tk <= 48; tk++) { var tx = -SQ + tk / 48 * SQ * 2; strip(1, seg([tx, 0, 0], [tx, tk % 12 ? (tk % 2 ? -.010 : -.018) : -.032, 0]), 0, 0, .7); }
  strip(60, seg([-SQ, 0, 0], [SQ, SQ * 2, 0]), 0, 0, .16); strip(60, seg([SQ, 0, 0], [-SQ, SQ * 2, 0]), 0, 1, .16);
  for (var gi = 1; gi < 4; gi++) for (var gj = 0; gj < 3; gj++) strip(420, circ(1 + gj * .012, 0, 0), gi, gj, gj ? .4 : 1);
  strip(200, circ(.082, 0, 0), 4, 0, 1.5); strip(200, circ(.088, 0, 0), 4, 1, .6);
  var linN = ld.length / 8, linV = vao([[new Float32Array(ld), [[0, 4, FL, 32, 0], [1, 4, FL, 32, 16]]]]);

  var figV = null, figI = 0, figN = 0;
  function load(b) {
    var h = new Uint32Array(b, 0, 2), n = h[0], o = 8, S = gl.SHORT, B = gl.BYTE; figI = h[1]; figN = n;
    function part(T, k) { var a = new T(b, o, k); o += a.byteLength; return a; }
    var A = part(Int16Array, n * 4), C = part(Int16Array, n * 4), NA = part(Int8Array, n * 4), NC = part(Int8Array, n * 4), I = part(Uint16Array, figI);
    figV = vao([[A, [[0, 4, S, 0, 0]]], [C, [[1, 4, S, 0, 0]]], [NA, [[2, 3, B, 4, 0, 1]]], [NC, [[3, 3, B, 4, 0, 1]]]], I);
    born = still ? 1 : 0; if (!running) draw();
  }

  // the camera
  var W = 1, H = 1, dpr = 1, q = 1, t = 20, born = still ? 1 : 0, bg = still ? 1 : 0, look = [0, 0], want = [0, 0], cur = null, stops = [], sy = 0;
  function flat(v) { var wide = W > H * 1.02, f = v.at.concat([v.yaw, v.pitch, 0, wide ? v.X : v.x, wide ? v.Y : v.y, v.fan, v.geo, v.arm, v.ring], v.sky); f[5] = Math.max(wide ? v.H : v.h, wide ? 0 : v.w * H / W) / (2 * FOV); return f; }
  function size() {
    var r = box.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, r.width < 700 ? 2 : 1.5) * q;
    W = cv.width = Math.max(1, Math.round(r.width * dpr)); H = cv.height = Math.max(1, Math.round(r.height * dpr)); measure();
  }
  function measure() {
    stops = []; var vh = window.innerHeight;
    document.querySelectorAll('[data-view]').forEach(function (s) {
      var b = s.getBoundingClientRect(), top = b.top + window.scrollY, v = flat(VIEWS[s.dataset.view] || VIEWS.hero);
      // hold the view while its section is on the screen, move between sections
      stops.push([Math.max(0, top - vh * .18), v]); if (b.height > vh) stops.push([top + b.height - vh * .95, v]);
    });
  }
  function aim(y) {
    if (!stops.length) return flat(VIEWS.hero);
    if (still || y <= stops[0][0]) return stops[0][1];
    for (var i = 0; i < stops.length - 1; i++) if (y < stops[i + 1][0]) {
      var f = Math.max(0, Math.min(1, (y - stops[i][0]) / Math.max(1, stops[i + 1][0] - stops[i][0]))); f = f * f * (3 - 2 * f);
      return stops[i][1].map(function (a, k) { return k === 5 ? Math.exp(Math.log(a) * (1 - f) + Math.log(stops[i + 1][1][k]) * f) : a + (stops[i + 1][1][k] - a) * f; });
    }
    return stops[stops.length - 1][1];
  }
  function mul(a, b) { var o = new Float32Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) for (var k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; }
  function camera(c) {
    var yaw = c[3] + look[0] * .22 + Math.sin(t * .17) * .05, pit = c[4] - look[1] * .10 + Math.sin(t * .13) * .02, D = c[5];
    var cy = Math.cos(yaw), sy_ = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    var z = [sy_ * cp, sp, cy * cp], x = [cy, 0, -sy_], y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    var e = [c[0] + z[0] * D, c[1] + z[1] * D, c[2] + z[2] * D], n = .02, f = 12, dot = function (a) { return a[0] * e[0] + a[1] * e[1] + a[2] * e[2]; };
    var V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x), -dot(y), -dot(z), 1];
    var ox = c[6] * 2 - 1, oy = 1 - c[7] * 2, Pm = [H / W / FOV, 0, 0, 0, 0, 1 / FOV, 0, 0, -ox, -oy, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0];
    return { m: mul(Pm, V), e: e };
  }
  function draw() {
    var c = cur || aim(0), C = camera(c), m = C.m, px = H / 1000 * (W > H ? 1.25 : 1.05), dim = Math.pow(Math.min(1, px), 1.6);
    var L = [c[0] * .35, .66, -.25], lw = m[3] * L[0] + m[7] * L[1] + m[11] * L[2] + m[15];
    var lx = (m[0] * L[0] + m[4] * L[1] + m[8] * L[2] + m[12]) / lw, ly = (m[1] * L[0] + m[5] * L[1] + m[9] * L[2] + m[13]) / lw;
    var ux = [W * (.5 + .5 * Math.max(-1.1, Math.min(1.1, lx))), H * (.5 + .5 * Math.max(-1.1, Math.min(1.1, ly)))], S = Math.min(Math.max(W, H) * .95, H / (2 * FOV * lw) * 1.05), ease = 1 - Math.pow(1 - born, 3);
    gl.viewport(0, 0, W, H); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    function use(p) {
      gl.useProgram(p); var u = p.u; if (u.uC) gl.uniform2f(u.uC, ux[0], ux[1]); if (u.uRes) gl.uniform2f(u.uRes, W, H); if (u.uS) gl.uniform1f(u.uS, S); if (u.uT) gl.uniform1f(u.uT, t);
      if (u.uIn) gl.uniform1f(u.uIn, ease); if (u.uPx) gl.uniform1f(u.uPx, px); if (u.uDim) gl.uniform1f(u.uDim, dim); if (u.uLook) gl.uniform2f(u.uLook, look[0], look[1]); if (u.uV) gl.uniformMatrix4fv(u.uV, false, m); if (u.uEye) gl.uniform3fv(u.uEye, C.e);
      if (u.uSky) gl.uniform3f(u.uSky, c[12], c[13], c[14]); if (u.uG) gl.uniform4f(u.uG, c[9], c[10], c[11], 0); return u;
    }
    var u = use(P.sky); gl.uniform1f(u.uIn, 1 - Math.pow(1 - bg, 3)); gl.bindVertexArray(skyV); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    u = use(P.thr); gl.uniform1f(u.uIn, bg); gl.bindVertexArray(thrV); gl.drawArrays(gl.POINTS, 0, thrN);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    if (figV) {
      gl.bindVertexArray(figV); var solid = Math.max(0, Math.min(1, (born - .62) / .3));
      if (solid > 0) {
        u = use(P.fig); gl.uniform1f(u.uM, 0); gl.uniform1f(u.uGhost, 0); gl.uniform1f(u.uIn, 1);
        gl.blendColor(0, 0, 0, solid); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
        gl.drawElements(gl.TRIANGLES, figI, gl.UNSIGNED_SHORT, 0); gl.blendFunc(gl.ONE, gl.ONE);
      }
      gl.depthMask(false);
      if (solid > 0) { // the raised arms, and the sweep between: a fan of light
        var beat = .5 + .5 * Math.sin(t * .55);
        [[1, 1], [.75, .30 + .3 * beat], [.5, .16 + .3 * beat], [.25, .10 + .25 * beat]].forEach(function (g) {
          u = use(P.fig); gl.uniform1f(u.uM, g[0]); gl.uniform1f(u.uGhost, g[1] * solid * c[8]); gl.drawElements(gl.TRIANGLES, figI, gl.UNSIGNED_SHORT, 0);
        });
      }
      u = use(P.dust); gl.uniform1f(u.uM, 0); gl.uniform1f(u.uIn, born); gl.drawArrays(gl.POINTS, 0, figN);
    }
    gl.disable(gl.CULL_FACE); gl.depthMask(false); gl.bindVertexArray(linV);
    use(P.lin); gl.drawArrays(gl.LINES, 0, linN); use(P.lpt); gl.drawArrays(gl.POINTS, 0, linN);
    gl.depthMask(true); gl.bindVertexArray(null);
  }

  var running = false, held = false, lost = false, raf = 0, last = 0, slow = 0, count = 0;
  function loop(now) {
    if (!running) return;
    var ms = now - last, dt = Math.min(.05, ms / 1000 || 0), k; last = now; t += dt; bg = Math.min(1, bg + dt / 1.6); if (figV) born = Math.min(1, born + dt / 3.4);
    for (k = 0; k < 2; k++) look[k] += (want[k] - look[k]) * Math.min(1, dt * 2.5);
    sy += (window.scrollY - sy) * Math.min(1, dt * 7); cur = aim(sy); draw();
    // a slow phone gets fewer pixels, never fewer frames (uDim keeps the fine lines fine)
    if (ms < 200) { slow += ms; if (++count === 45) { if (slow / count > 26 && dpr > .8) { q *= .8; size(); } slow = count = 0; } }
    raf = requestAnimationFrame(loop);
  }
  function set() {
    var go = !document.hidden && !held && !still && !lost;
    if (go && !running) { running = true; last = performance.now(); slow = count = 0; raf = requestAnimationFrame(loop); }
    else if (!go && running) { running = false; cancelAnimationFrame(raf); }
  }
  size(); sy = window.scrollY; draw(); box.classList.add('is-live');
  fetch(cv.dataset.figure).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(load).catch(function () { box.classList.remove('is-live'); root.classList.add('flat'); held = true; set(); });
  if (!still) {
    btn.hidden = false;
    btn.addEventListener('click', function () { held = !held; btn.classList.toggle('held', held); btn.setAttribute('aria-label', (held ? 'Play' : 'Pause') + ' the moving picture'); set(); });
    window.addEventListener('scroll', function () { if (held) { sy = window.scrollY; cur = aim(sy); requestAnimationFrame(draw); } }, { passive: true });
    window.addEventListener('pointermove', function (e) { want = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; }, { passive: true });
  }
  cv.addEventListener('webglcontextlost', function () { lost = true; box.classList.remove('is-live'); root.classList.add('flat'); set(); });
  document.addEventListener('visibilitychange', set);
  window.addEventListener('resize', function () { var r = box.getBoundingClientRect(); if (Math.round(r.width * dpr) !== W || Math.round(r.height * dpr) !== H) { size(); if (!running) draw(); } });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.querySelector('.home') || document.body);
  set();
  // for tests and stills: show one view at one moment
  window.beingShow = function (name, at) { held = true; set(); t = at || 24; born = bg = 1; cur = flat(VIEWS[name]); look = [0, 0]; draw(); };
})();

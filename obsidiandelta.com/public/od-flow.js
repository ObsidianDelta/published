// 2026-12-24 showcase: light runs along the ribbons of every picture band (and the three-doors
// picture), toward the mark.
// The bands are plain inline SVG; this copies some of their own lines and sends a short bright
// dash down each copy. No script, or a visitor who asks for reduced motion: the still band stays.
(function () {
  if (!document.querySelectorAll || !window.requestAnimationFrame) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var bands = document.querySelectorAll('svg.art-band, svg.art-doors');
  if (!bands.length) return;
  var css = document.createElement('style');
  css.textContent = '@keyframes odFlow{from{stroke-dashoffset:var(--f)}to{stroke-dashoffset:var(--t)}}' +
    'svg .fl{stroke-opacity:1;opacity:.95;stroke-width:1.9;stroke-linecap:round;animation:odFlow var(--d) linear var(--w) infinite;animation-play-state:paused}' +
    'svg.is-flowing .fl{animation-play-state:running}';
  document.head.appendChild(css);
  var MAX = 26;
  function dress(svg) {
    var paths = svg.querySelectorAll('g.rb path'), step = Math.max(1, Math.ceil(paths.length / MAX)), i, p, len, c, seg;
    for (i = 0; i < paths.length; i += step) {
      p = paths[i];
      try { len = p.getTotalLength(); } catch (e) { continue; }
      if (!(len > 200)) continue;
      seg = 50 + Math.random() * 90;
      c = p.cloneNode(false);
      c.setAttribute('class', 'fl');
      c.style.strokeDasharray = seg.toFixed(0) + ' ' + (len + seg).toFixed(0);
      c.style.setProperty('--f', seg.toFixed(0));
      c.style.setProperty('--t', (-len).toFixed(0));
      c.style.setProperty('--d', (3.2 + Math.random() * 4.2).toFixed(2) + 's');
      c.style.setProperty('--w', (-Math.random() * 7).toFixed(2) + 's');
      p.parentNode.appendChild(c);
    }
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    for (var k = 0; k < es.length; k++) es[k].target.classList.toggle('is-flowing', es[k].isIntersecting);
  }, { rootMargin: '80px' }) : null;
  for (var b = 0; b < bands.length; b++) {
    dress(bands[b]);
    if (io) io.observe(bands[b]); else bands[b].classList.add('is-flowing');
  }
})();

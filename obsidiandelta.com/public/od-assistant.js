// Obsidian Delta: the assistant view, and one place where every page's tools are registered.
//
// A page hands its tools to ODAssistant.tool(). Each tool is then used two ways:
//   1. WebMCP. Registered with the browser where it offers document.modelContext (the
//      current name) or navigator.modelContext (the older one). registerTool returns a
//      promise in current Chrome and returned nothing before; both are handled. A tool may
//      return a string or the older { content: [{ type: 'text', text }] } shape; the browser
//      is always given a string, which is what the current specification expects.
//   2. The assistant view. A full-screen view every visitor can switch to, in any browser.
//      The questions are scripted (a page adds its own with ODAssistant.ask()), and the
//      answers come from calling the same tools, so a visitor sees what a real assistant gets.
//
// A tool marked { emulate: false } is registered for real assistants but is never called
// from the assistant view. Use it for anything that writes, such as register_partner.
//
// Nothing here talks to a server. No visitor data is stored; one sessionStorage flag
// remembers which view the visitor is in while they move between pages.
(function () {
  if (window.ODAssistant) return;
  var SITE = 'https://www.obsidiandelta.com';
  var tools = [], byName = {}, questions = [], mounted = false;
  var mc = (typeof document !== 'undefined' && document.modelContext)
        || (typeof navigator !== 'undefined' && navigator.modelContext);
  var canRegister = !!(mc && typeof mc.registerTool === 'function');
  var counts = { done: 0, failed: 0 };

  function textOf(r) {
    if (typeof r === 'string') return r;
    if (r && Array.isArray(r.content)) {
      var t = r.content.map(function (c) { return c && c.text != null ? String(c.text) : ''; }).join('\n');
      return r.isError ? 'Error: ' + t : t;
    }
    try { return JSON.stringify(r, null, 2); } catch (e) { return String(r); }
  }
  function status() {
    var wm = document.getElementById('wm');
    if (!wm) return;
    var set = function (state, msg) { wm.dataset.state = state; wm.textContent = msg; };
    if (!canRegister) set('off', 'This browser does not offer WebMCP yet, so a real assistant cannot call the tools from here. The assistant view calls the same tools itself, so you can see what one would get.');
    else if (counts.done) set('live', 'Live: ' + counts.done + ' tools are registered with this browser for an assistant to call.');
    else if (counts.failed) set('off', 'This browser has WebMCP, but it declined the tools on this page.');
  }
  function tool(t) {
    tools.push(t); byName[t.name] = t;
    if (!canRegister) return;
    var spec = { name: t.name, description: t.description, inputSchema: t.inputSchema,
      execute: async function (input, extra) { return textOf(await t.execute(input || {}, extra)); } };
    if (t.annotations) spec.annotations = t.annotations;
    try {
      var r = mc.registerTool(spec);
      if (r && typeof r.then === 'function') r.then(function () { counts.done++; status(); }, function () { counts.failed++; status(); });
      else { counts.done++; status(); }
    } catch (e) { counts.failed++; status(); }
  }

  // ------------------------------------------------------------------ site-wide tool
  var PAGES = [
    { name: 'Home', url: '/', what: 'What Obsidian Delta does: a website, a phone line and screens as one system, and the ways in.' },
    { name: 'Pricing', url: '/pricing/', what: 'The published price book in Canadian dollars, add-ons, and pricing by country.' },
    { name: 'Partners', url: '/partners/', what: 'The partner program for local studios, agencies and freelancers, and the registration form.' },
    { name: 'EMBER', url: '/lab/ember.html', what: 'Working simulation: a restaurant taking orders from its site, its phone and an AI assistant.' },
    { name: 'SCRY', url: '/lab/scry.html', what: 'Working simulation: a showroom TV wall that follows an opted-in visitor.' },
    { name: 'TRIAD', url: '/lab/triad.html', what: 'Working simulation: three stores on one screen network.' },
    { name: 'Opportunities', url: '/opportunities/', what: 'Learning packages built for you, French editions, and ways to build with us.' },
    { name: 'The cognitive companion', url: '/blog/cognitive-companion/', what: 'What we mean by a cognitive companion, and where this is going.' },
    { name: 'Blog', url: '/blog/', what: 'Our writing: the telephony record, the DAX Foundation, and how we work.' },
    { name: 'Privacy', url: '/privacy/', what: 'What we collect, why, and what we never do with it.' }
  ];
  tool({
    name: 'get_site_map',
    description: 'The pages of obsidiandelta.com, each with its address and one line on what it holds. Use it to decide where to take the person you are assisting. The pricing, partners and simulation pages carry tools of their own.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: async function () {
      return JSON.stringify({ site: SITE, pages: PAGES.map(function (p) { return { name: p.name, url: SITE + p.url, what: p.what }; }) }, null, 2);
    }
  });

  // ------------------------------------------------------------------ the view
  var CSS = [
    '.av-switch{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:90;display:flex;padding:4px;background:rgba(12,11,9,.94);border:1px solid #2a2620;border-radius:999px;box-shadow:0 8px 30px rgba(0,0,0,.6)}',
    '.av-switch button{font:500 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#8d887d;background:none;border:0;border-radius:999px;padding:11px 16px;cursor:pointer;white-space:nowrap}',
    '.av-switch button[aria-pressed="true"]{background:#E89339;color:#000}',
    '.av-switch button:focus-visible,.av button:focus-visible,.av a:focus-visible,.av summary:focus-visible{outline:2px solid #E89339;outline-offset:3px}',
    'html.av-open{overflow:hidden}',
    '.av{position:fixed;inset:0;z-index:80;overflow-y:auto;overscroll-behavior:contain;background:#000;color:#FAFAFA;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.6}',
    '.av[hidden]{display:none}',
    '.av__in{max-width:720px;margin:0 auto;padding:26px 20px 130px}',
    '.av__head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding-bottom:16px;border-bottom:1px solid #222;margin-bottom:26px}',
    '.av__brand{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;font-size:18px;color:#FAFAFA;text-decoration:none}',
    '.av__mode{font:500 11px/1.4 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#E89339;text-align:right}',
    '.av__msg{margin:0 0 16px;max-width:92%}',
    '.av__msg p{margin:0}.av__msg p+p,.av__msg ul+p,.av__msg p+ul{margin-top:12px}',
    '.av__msg--person{margin-left:auto;width:fit-content;background:#E89339;color:#000;padding:10px 16px;border-radius:18px 18px 4px 18px;font-weight:500}',
    '.av__msg--assistant{background:#0c0b09;border:1px solid #2a2620;padding:18px 20px 20px;border-radius:4px 18px 18px 18px;color:#E5E5E5}',
    '.av__who{font:500 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#8d887d;margin-bottom:10px!important}',
    '.av__call{margin:0 0 16px;max-width:92%;border:1px dashed #5a3a1c;border-radius:10px;background:rgba(232,147,57,.05)}',
    '.av__call summary{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:10px 14px;cursor:pointer;list-style:none}',
    '.av__call summary::-webkit-details-marker{display:none}',
    '.av__call summary::after{content:"see what came back";margin-left:auto;font:400 11px/1 "JetBrains Mono",ui-monospace,monospace;color:#8d887d;border-bottom:1px solid #2a2620}',
    '.av__call[open] summary::after{content:"hide"}',
    '.av__calltag{font:500 10px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#000;background:#E89339;padding:4px 7px;border-radius:4px}',
    '.av__call code{font:400 13px/1.4 "JetBrains Mono",ui-monospace,monospace;color:#f6b36a;overflow-wrap:anywhere}',
    '.av__call pre{margin:0;padding:12px 14px;border-top:1px dashed #5a3a1c;font:400 12px/1.55 "JetBrains Mono",ui-monospace,monospace;color:#8d887d;white-space:pre-wrap;overflow-wrap:anywhere;max-height:300px;overflow:auto}',
    '.av__list{list-style:none;margin:14px 0 0;padding:0;border-top:1px solid #2a2620}',
    '.av__list li{padding:12px 0;border-bottom:1px solid #2a2620;display:flex;flex-direction:column;gap:3px}',
    '.av__list strong,.av__big{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;font-size:18px;color:#FAFAFA}',
    '.av__big{text-decoration:none;border-bottom:1px solid #E89339;align-self:flex-start}',
    '.av__what{font-size:15px;color:#E5E5E5}',
    '.av__status{font:500 10px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#8d887d}',
    '.av__status--live{color:#E89339}',
    '.av__note{font-size:13px;color:#8d887d}',
    '.av__actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px!important}',
    '.av__show,.av__chip,.av__ask{font:inherit;cursor:pointer;text-decoration:none;text-align:left;border-radius:999px;transition:background .2s,color .2s,border-color .2s}',
    '.av__show{font:500 12px/1.3 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.06em;color:#E89339;background:none;border:1px solid #E89339;padding:9px 15px}',
    '.av__show:hover{background:#E89339;color:#000}',
    '.av__chip{font-size:14px;line-height:1.3;color:#E5E5E5;background:none;border:1px solid #2a2620;padding:7px 13px}',
    '.av__chip:hover{color:#E89339;border-color:#E89339}',
    '.av__asks{margin-top:26px;padding-top:20px;border-top:1px solid #222}',
    '.av__asks[hidden]{display:none}',
    '.av__askhead{font:500 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#8d887d;margin:0 0 14px}',
    '.av__askrow{display:flex;flex-wrap:wrap;gap:10px}',
    '.av__ask{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;font-size:16px;line-height:1.3;color:#FAFAFA;background:#0c0b09;border:1px solid #2a2620;border-radius:14px;padding:13px 17px}',
    '.av__ask:hover{border-color:#E89339;color:#E89339}',
    '.av__foot{margin-top:30px;font-size:13px;color:#8d887d;max-width:60ch}',
    '.av__foot a{color:#8d887d}',
    '@media (prefers-reduced-motion:reduce){.av__show,.av__chip,.av__ask{transition:none}}'
  ].join('\n');

  var view, log, asks, row, sw, busy = false, started = false, lastY = 0;

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function link(label, url, cls) {
    var a = el('a', cls, label);
    url = String(url);
    if (url.indexOf(SITE + '/') === 0) url = url.slice(SITE.length);
    a.href = url;
    if (/^https?:/.test(url)) a.rel = 'noopener nofollow';
    return a;
  }
  function remember(v) { try { sessionStorage.setItem('od-view', v); } catch (e) {} }
  function recalled() { try { return sessionStorage.getItem('od-view'); } catch (e) { return null; } }

  function setView(v) {
    var on = v === 'assistant';
    remember(on ? 'assistant' : 'site');
    if (on === !view.hidden) return;
    if (on) lastY = window.scrollY;
    view.hidden = !on;
    document.documentElement.classList.toggle('av-open', on);
    Array.prototype.forEach.call(sw.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', String((b.dataset.view === 'assistant') === on));
    });
    if (on && !started) { started = true; hello(); }
    if (!on) window.scrollTo({ top: lastY, behavior: 'instant' });
  }
  function add(node) {
    log.appendChild(node);
    if (!view.hidden) node.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    return node;
  }
  var ui = {
    el: el, link: link, site: SITE,
    person: function (words) { add(el('div', 'av__msg av__msg--person')).appendChild(el('p', null, words)); },
    assistant: function (words) {
      var box = add(el('div', 'av__msg av__msg--assistant'));
      box.appendChild(el('p', 'av__who', 'Assistant'));
      if (words) box.appendChild(el('p', null, words));
      return box;
    },
    // One tool call, shown as a card. What came back sits behind a disclosure.
    call: async function (name, args) {
      var card = add(el('details', 'av__call'));
      var sum = el('summary');
      sum.appendChild(el('span', 'av__calltag', 'tool call'));
      sum.appendChild(el('code', null, name + '(' + (args && Object.keys(args).length ? JSON.stringify(args) : '') + ')'));
      card.appendChild(sum);
      var t = byName[name];
      var out = t.emulate === false ? 'Not called. This tool changes something, so it is only run by a real assistant with the person\'s consent.' : textOf(await t.execute(args || {}, {}));
      card.appendChild(el('pre', null, out));
      return out;
    },
    p: function (box, words, cls) { return box.appendChild(el('p', cls || null, words)); },
    note: function (box, words) { return box.appendChild(el('p', 'av__note', words)); },
    // items: [{ status, live, title, href, what }]
    list: function (box, items) {
      var ul = el('ul', 'av__list');
      items.forEach(function (i) {
        var li = el('li');
        if (i.status) li.appendChild(el('span', 'av__status' + (i.live ? ' av__status--live' : ''), i.status));
        if (i.title) li.appendChild(i.href ? link(i.title, i.href, 'av__big') : el('strong', null, i.title));
        [].concat(i.what || []).forEach(function (w) { li.appendChild(el('span', 'av__what', w)); });
        ul.appendChild(li);
      });
      return box.appendChild(ul);
    },
    actions: function (box, nodes) {
      var r = el('p', 'av__actions');
      nodes.forEach(function (n) { if (n) r.appendChild(n); });
      return box.appendChild(r);
    },
    go: function (label, url) { return link(label + ' \u2192', url, 'av__show'); },
    chipLink: function (label, url) { return link(label, url, 'av__chip'); },
    // A follow-up the visitor can click: it becomes their next line.
    chip: function (label, run) {
      var b = el('button', 'av__chip', label);
      b.type = 'button';
      b.addEventListener('click', function () { if (!busy) turn(label, run); });
      return b;
    },
    // Back to the website, at one section of this page.
    show: function (id, label) {
      var b = el('button', 'av__show', (label || 'Show me on the site') + ' \u2192');
      b.type = 'button';
      b.addEventListener('click', function () {
        if (byName.open_section) ui.call('open_section', { section: id });
        else ODAssistant.showSection(id);
      });
      return b;
    }
  };

  async function turn(words, run) {
    busy = true; asks.hidden = true;
    ui.person(words);
    try { await run(ui); }
    catch (e) { ui.assistant('That tool did not answer. Everything is still on the page: switch back to the website.'); }
    busy = false; asks.hidden = false;
    if (!view.hidden) asks.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  }
  function hello() {
    ui.assistant('This is the same site, the way an AI assistant meets it: as tools it can call, not as a layout to look at. Ask one of these and watch the cards go back and forth.');
    questions.concat([{ ask: 'What else is on this site?', run: async function (ui) {
      var r = JSON.parse(await ui.call('get_site_map'));
      var here = location.pathname;
      var box = ui.assistant('These are the pages. Open one and you stay in the assistant view, with that page\'s own tools.');
      ui.list(box, r.pages.filter(function (p) { return p.url !== SITE + here; }).map(function (p) { return { title: p.name, href: p.url, what: p.what }; }));
    } }]).forEach(function (q) {
      var b = el('button', 'av__ask', q.ask);
      b.type = 'button';
      b.addEventListener('click', function () { if (!busy) turn(q.ask, q.run); });
      row.appendChild(b);
    });
  }

  function mount() {
    if (mounted) return; mounted = true;
    document.head.appendChild(el('style', null, CSS));

    view = el('div', 'av'); view.id = 'av'; view.hidden = true;
    view.setAttribute('role', 'dialog'); view.setAttribute('aria-modal', 'true');
    view.setAttribute('aria-label', 'Obsidian Delta, assistant view');
    var inner = el('div', 'av__in');
    var head = el('div', 'av__head');
    head.appendChild(link('Obsidian Delta', '/', 'av__brand'));
    head.appendChild(el('span', 'av__mode', 'Assistant view'));
    inner.appendChild(head);
    log = el('div'); log.setAttribute('aria-live', 'polite'); inner.appendChild(log);
    asks = el('div', 'av__asks');
    asks.appendChild(el('p', 'av__askhead', 'Ask'));
    row = el('div', 'av__askrow'); asks.appendChild(row);
    inner.appendChild(asks);
    var foot = el('p', 'av__foot', 'An emulation: the questions are scripted and the answers are real. Each one comes from calling a tool this page offers through WebMCP, the same call an AI assistant makes. ');
    foot.appendChild(link('About WebMCP', 'https://developer.chrome.com/docs/ai/webmcp'));
    foot.appendChild(document.createTextNode('.'));
    inner.appendChild(foot);
    view.appendChild(inner);
    document.body.appendChild(view);

    sw = el('div', 'av-switch'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'How to view this site');
    [['site', 'Website'], ['assistant', 'Assistant']].forEach(function (v) {
      var b = el('button', null, v[1]);
      b.type = 'button'; b.dataset.view = v[0];
      b.setAttribute('aria-pressed', String(v[0] === 'site'));
      b.addEventListener('click', function () { setView(v[0]); });
      sw.appendChild(b);
    });
    document.body.appendChild(sw);

    Array.prototype.forEach.call(document.querySelectorAll('[data-open-assistant]'), function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); setView('assistant'); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !view.hidden) setView('site'); });
    status();
    if (recalled() === 'assistant') setView('assistant');
  }

  window.ODAssistant = {
    tool: tool,
    ask: function (q) { questions.push(q); },
    textOf: textOf,
    // Leave the assistant view and bring one element of the page into sight.
    showSection: function (id) {
      var node = document.getElementById(id);
      if (!node) return false;
      if (view && !view.hidden) setView('site');
      if (window.odUnfold) window.odUnfold(node);
      node.scrollIntoView({ behavior: 'instant', block: 'start' });
      return true;
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

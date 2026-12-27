---
title: "Two labs open: a gift, and an open call"
description: "The Sound Lab and the Gesture Lab open. The Sound Lab studies heartbeats and the language of love, and opens with a gift: what does love sound like? The Gesture Lab studies what passes between people without words, and opens with an open call to every place of learning."
image: opening/doors-open
date: 2026-11-04
updated: 2026-12-27
draft: false
unlisted: true
short: the-gesture-lab
related:
  - url: /gift/
    label: "What does love sound like? (the gift, in the Sound Lab)"
  - url: /partners/
    label: "The open call, and Gesture Lab registration"
  - url: https://re.ui.research.daxfoundation.org/reui-start
    label: "Re·UI, the research sampler (the Gesture Lab)"
  - url: https://daxfoundation.org/metadax/research/#formerly-brunswicklab
    label: "DAX Foundation Research"
  - url: https://research.daxfoundation.org/
    label: "DAX Research"
---

<style>
  .gx-fig { margin: 2.25rem 0; }
  .gx-fig img, .gx-pair img, .gx-ballet img { display: block; width: 100%; height: auto; border: 1px solid var(--line); background: #000; }
  .gx-fig figcaption, .gx-pair figcaption, .gx-cap { margin-top: 0.65rem; font-size: 0.875rem; line-height: 1.5; color: var(--muted); }
  .gx-label { display: block; margin-bottom: 0.35rem; font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--faint); }
  .gx-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin: 2.25rem 0; align-items: start; }
  .gx-pair figure { margin: 0; }
  .gx-gift { display: block; margin: 1.75rem 0; padding: 1.25rem 1.4rem; border: 1px solid #3a3222; background: linear-gradient(135deg, #17130b, #0d0d0d 70%); color: var(--fg); text-decoration: none; }
  .prose a.gx-gift { border-bottom: 1px solid #3a3222; }
  .gx-gift strong { display: block; font-size: 1.25rem; font-weight: 400; color: #f1d9a0; }
  .gx-gift span { display: block; margin-top: 0.35rem; font-size: 0.9375rem; color: var(--muted); }
  .gx-gift:hover, .gx-gift:focus-visible { border-color: #8a6d33; }
  /* The card ballet: a plain numbered list of frames; the script turns it into a player. */
  .gx-ballet { margin: 2.25rem 0; }
  .gx-ballet ol { list-style: none; margin: 0; padding: 0; }
  .gx-ballet li { margin: 0 0 1.75rem; }
  .gx-ballet li figure { margin: 0; }
  .gx-ballet .gx-step { color: #f1d9a0; margin-right: 0.4rem; }
  .gx-ballet .gx-controls { display: none; }
  .gx-ballet.is-live ol { display: grid; }
  .gx-ballet.is-live li { grid-area: 1 / 1; margin: 0; opacity: 0; visibility: hidden; transition: opacity 0.7s ease, visibility 0s linear 0.7s; }
  .gx-ballet.is-live li.is-on { opacity: 1; visibility: visible; transition: opacity 0.7s ease; }
  .gx-ballet.is-live .gx-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-top: 0.9rem; }
  .gx-controls button { all: unset; box-sizing: border-box; cursor: pointer; padding: 0.4rem 0.7rem; border: 1px solid var(--line); color: var(--muted); font-size: 0.8125rem; letter-spacing: 0.04em; }
  .gx-controls button[aria-pressed="true"], .gx-controls button[aria-current="step"] { border-color: #8a6d33; color: #f1d9a0; }
  .gx-controls button:hover, .gx-controls button:focus-visible { color: var(--fg); border-color: var(--muted); }
  .gx-controls .gx-play { margin-left: auto; }
  .gx-lab { position: relative; aspect-ratio: 16 / 9; margin: 2.25rem 0 0.75rem; border: 1px solid var(--line); background: #000; overflow: hidden; }
  .gx-lab button { all: unset; box-sizing: border-box; display: block; width: 100%; height: 100%; cursor: pointer; position: relative; }
  .gx-lab button img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0.7; transition: opacity 0.25s; }
  .gx-lab button:hover img, .gx-lab button:focus-visible img { opacity: 0.92; }
  .gx-lab button span { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); padding: 0.7rem 1.3rem; border: 1px solid var(--fg); background: rgba(10, 10, 10, 0.8); color: var(--fg); font-size: 1rem; letter-spacing: 0.04em; white-space: nowrap; }
  .gx-lab iframe { display: block; width: 100%; height: 100%; border: 0; }
  /* Wide pieces break out of the reading column, centred on it; on a phone they are the column. */
  .prose .gx-wide { width: min(64rem, calc(100vw - 2rem)); max-width: none; margin-left: calc((100% - min(64rem, calc(100vw - 2rem))) / 2); }
  .prose .gx-cap { color: var(--muted); margin-bottom: 1.5rem; }
  @media (max-width: 40rem) {
    .gx-pair { grid-template-columns: 1fr; }
    .gx-controls .gx-play { margin-left: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .gx-ballet.is-live li, .gx-ballet.is-live li.is-on { transition: none; }
  }
  .gx-labs { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin: 2rem 0; }
  .gx-labs a { display: block; padding: 1.1rem 1.25rem; border: 1px solid var(--line); background: #0f0f0f; color: var(--fg); text-decoration: none; }
  .prose .gx-labs a { border-bottom: 1px solid var(--line); }
  .gx-labs a:hover, .gx-labs a:focus-visible { border-color: #8a6d33; }
  .gx-labs strong { display: block; font-weight: 400; font-size: 1.125rem; color: #f1d9a0; }
  .gx-labs span { display: block; margin-top: 0.3rem; font-size: 0.9375rem; color: var(--muted); }
  .gx-share { margin: 2rem 0; padding: 1.1rem 1.25rem; border: 1px solid #3a3222; background: #120f09; }
  .gx-share p { margin: 0 0 0.75rem; }
  .gx-share button { all: unset; box-sizing: border-box; cursor: pointer; padding: 0.45rem 0.8rem; border: 1px solid #8a6d33; color: #f1d9a0; font-size: 0.875rem; }
  .gx-share button:hover, .gx-share button:focus-visible { background: #17130b; }
  .gx-share .gx-copied { margin-left: 0.75rem; font-size: 0.875rem; color: var(--muted); }
  @media (max-width: 40rem) { .gx-labs { grid-template-columns: 1fr; } }
</style>

Today the DAX Foundation opens two labs: the Sound Lab and the Gesture Lab.

> **Update, 27 December 2026.** The certificate came on 9 November. The call was first written to universities and colleges; it is now open to every place of learning, and [registration for the Gesture Lab is open](/partners/#register).

The Foundation filed its articles on 4 November 2026, and the certificate is on its way. We are marking the day the way we mean to go on: with something given away, something asked for, and an honest look at the work as it stands.

<div class="gx-labs">
  <a href="#the-sound-lab"><strong>The Sound Lab</strong><span>Heartbeats, and the language of love. It opens with a gift.</span></a>
  <a href="#the-gesture-lab"><strong>The Gesture Lab</strong><span>Re·UI: what passes between people without words. It opens with a call.</span></a>
</div>

## The Sound Lab

### First, a gift: what does love sound like?

The first thing the Foundation gives is a small studio for one question: what does love sound like? It runs in your browser. There is no account and nothing to install.

<a class="gx-gift" href="/gift/"><strong>What does love sound like?</strong><span>Tap love in your language, hold the heart, and make your own sound of love. Then share it, or remix someone else's.</span></a>

Here is what happens when you open it.

1. **A heartbeat.** A field of light gathers into a heart that beats, slowly, at 66 beats a minute. It starts without colour.
2. **Your language.** You tap the word for love in your language. There are 17 to choose from, from *amour* and *amor* to *حب* and *प्यार*. The tap rings a bell, and the colour blooms in.
3. **One question.** You hold the beating heart if you are 13 or older; its ring fills and its heartbeat quickens. “I'd rather not say” is always there as a button, and either answer is fine.
4. **The first experiment.** A film's love theme becomes its chords, the chords become the feelings you hear in them, the feelings become notes, and the notes become your sound. The studio guesses the feelings first; you decide. Every step plays as you go, and the light follows the sound and takes the colours of the feelings you chose.
5. **The reveal.** The light gathers into a ring of the twelve notes around your card, and your sound plays. It ends the way the language begins: love called and answered, D then G.
6. **Pass it on.** You can send it to someone, or remix it in one tap: one answer turns to its next choice, and the remix is a new generation of the same idea.

After the first one, there are 150 more experiments, in five rings that open as you go: Spark, Echo, Chorus, Harmony and Constellation. Some take a minute and some go deep. Or you can design your own: start from a song, a memory, a place, a person, the weather, a word in your language, and build the stages yourself. You pick the voice (bell, soft, glass or pulse) and the tempo. A notebook keeps what you made and what was sent to you, and you collect the letters of a small alphabet of love as you discover them.

It began with a piano piece the founder composed by feel, each note chosen for the emotion it stirs. Two hearts are two notes: D calls, G answers. Love comes first, and it means the whole range: family, friendship, belonging, care. Beside it grow the things we wanted the first gift to be about: tenderness, longing, hope, awe, curiosity, togetherness.

**What stays with you.** Everything you make stays in your browser. Nothing is sent anywhere. A link you share carries your experiment inside the link itself, after the “#”, and browsers do not send that part to any server. Words you type stay on your device unless you choose to put them in a link. There is no tracking on the page. One button erases everything it kept.

**The music.** Every sound is made in your browser from its own notes and chords. When an experiment starts from a film, it uses the chords only, credited to their composer: never the tune, never the words, never a recording.

**The languages.** The page and its 17 languages are new. Most translations are drafts awaiting review by native speakers, and the experiment texts are in English for now. The page says so where it applies.

The research behind it is building an open dataset of what love sounds like, free to anyone, anywhere. Short paid surveys at [research.daxfoundation.org](https://research.daxfoundation.org/) feed it today. Adding your own experiment to it will be optional, for people 16 or older, and you will see exactly what would be sent before anything is. That round is not open yet.

## The Gesture Lab

### An open call: Resonance UI

The second thing is a request. We are opening research into what we are calling Resonance UI, and we are looking for partners.

It is research into nonverbal communication. Learning has never been only words. It is a hand that points, eyes that follow it, a body that leans in, a voice that rises when something matters, a room that turns to look at the same thing. We want to study nonverbal, multimodal and embodied communication in learning, with care:

- gesture, and co-speech gesture: the hands that move with the words;
- gaze, and shared attention, especially across large displays;
- posture, and movement around shared displays;
- prosody: the pitch, timing and stress of the voice;
- embodied cognition: the body's part in thinking;
- how a group reasons together around shared visual material.

We are also assessing teacher receptivity: how ready teachers are to equip themselves, explicitly, to better enable learning in their students.

In the founder's words: "we're looking for a specific site where it could be the center of research for resonance UI." One place, a college, a university, a high school, a lab or a teacher-training program, anywhere in the world, where the work can live and be studied over time. Research partners are welcome. So is support for the work.

The data will be an open dataset. Brunswick Lab, formerly brunswicklab.com, is now part of [DAX Foundation Research](/metadax/research/#formerly-brunswicklab), and this is its work now.

### This is the call-out

If people learn where you are, this is for you: a university, a college, a high school, a trade school, a library, a community program, a workplace that trains people. [Register for the Gesture Lab](/partners/#register), and a person will write back. For now everyone who takes part is 18 or older.

We are doing this so we can start sharing research data with you, in a collaborative effort, to be used globally. That means open research data. It does not mean newsletters.

### We are experimenting with new ways of expressing cards

The third thing is a look at the work. Much of what we show is cards: a small surface that holds one idea. Here is how we have shown them until now.

<div class="gx-pair gx-wide">
  <figure><span class="gx-label">Before</span><img src="/figures/writing/a-gift-and-an-open-call/before-map.webp" width="1400" height="1273" loading="lazy" alt="The daxfoundation.org home page: a map of the DAX Foundation as a graph with three nodes, and beneath it three cards, one each for Nova DAX, Skippy DAX and the Constraint Protocol."><figcaption>The map on the home page, with a card for each of three builds.</figcaption></figure>
  <figure><span class="gx-label">Before</span><img src="/figures/writing/a-gift-and-an-open-call/before-chapter.webp" width="1400" height="1127" loading="lazy" alt="One chapter of the Meta DAX explainer: a small animated scene on the left and the chapter's question and text on the right."><figcaption>One chapter of the explainer: a scene, and the card's text beside it.</figcaption></figure>
</div>

These work. They are also flat: one screen, one reader, one card at a time.

Here is where they are going. The same kind of cards, in a scene that runs across three screens side by side, made for a room of people rather than one.

<div class="gx-ballet gx-wide" id="gx-ballet">
  <span class="gx-label">After</span>
  <ol>
    <li class="is-on"><figure><img src="/figures/writing/a-gift-and-an-open-call/after-1-arrive.webp" width="1280" height="676" loading="lazy" alt="Dark screen with glowing cards in French and English, joined by thin curved lines of light."><figcaption><span class="gx-step">1</span>The cards stream in and link to one another.</figcaption></figure></li>
    <li><figure><img src="/figures/writing/a-gift-and-an-open-call/after-2-throw.webp" width="1288" height="676" loading="lazy" alt="Two screens meeting at a bezel. On the left, a card is held; on the right, another card is in flight, trailing light, as it lands among the cards there."><figcaption><span class="gx-step">2</span>A card is picked up and thrown from one screen to the next.</figcaption></figure></li>
    <li><figure><img src="/figures/writing/a-gift-and-an-open-call/after-3-open.webp" width="1280" height="676" loading="lazy" alt="One card, Santé : la personne au centre, held open in the middle of the screen, with three smaller cards beneath it: the trap, the gesture, the teach-back."><figcaption><span class="gx-step">3</span>A card opens into its parts.</figcaption></figure></li>
    <li><figure><img src="/figures/writing/a-gift-and-an-open-call/after-4-sort.webp" width="1280" height="676" loading="lazy" alt="A screen titled Sept domaines, seven fields, with its cards sorted into a row along the bottom."><figcaption><span class="gx-step">4</span>The cards sort themselves, one group to each screen.</figcaption></figure></li>
    <li><figure><img src="/figures/writing/a-gift-and-an-open-call/after-5-converge.webp" width="1280" height="676" loading="lazy" alt="A white triangle, the Greek letter delta, drawn on a dark field, with cards streaming into it on trails of light."><figcaption><span class="gx-step">5</span>Everything converges into the Δ.</figcaption></figure></li>
  </ol>
  <div class="gx-controls" role="group" aria-label="Frames of the card scene">
    <button type="button" data-go="0">1</button><button type="button" data-go="1">2</button><button type="button" data-go="2">3</button><button type="button" data-go="3">4</button><button type="button" data-go="4">5</button>
    <button type="button" class="gx-play" aria-pressed="false">Play</button>
  </div>
</div>

<figure class="gx-fig gx-wide">
  <a href="/figures/writing/a-gift-and-an-open-call/after-4-sort-three-screens.webp"><img src="/figures/writing/a-gift-and-an-open-call/after-4-sort-three-screens.webp" width="2400" height="421" loading="lazy" alt="Three screens side by side, titled Le défi, La science and Sept domaines, each with its cards sorted into a row along the bottom."></a>
  <figcaption>The sorting moment across all three screens: the challenge, the science, the seven fields. Open the image to see it full size.</figcaption>
</figure>

None of this is finished. It is how we are learning what a card can do when more than one person is in the room.



### Inside the Gesture Lab

The fourth thing is the lab itself: Re·UI, the research sampler we built to study nonverbal, multimodal communication. It plays a short intro reel, about thirty seconds, then settles into a plain laboratory demo that a phone can drive.

<div class="gx-lab gx-wide" id="gx-lab">
  <button type="button" aria-label="Start the research sampler here">
    <img src="/figures/writing/a-gift-and-an-open-call/lab-poster.webp" width="1280" height="720" loading="lazy" alt="The research sampler: cards in French and English on a dark field, linked by lines of light.">
    <span>Start the lab here</span>
  </button>
</div>
<p class="gx-cap gx-wide">Each visitor gets a fresh room. <a id="gx-lab-start" href="https://re.ui.research.daxfoundation.org/reui-start">Open it on your own screens</a>, with a phone to drive it.</p>

Your phone is only a remote control. It sends two things: 21 points for each hand, which trace the gesture and where you point, and, if you choose to speak a command, the words it recognised. Nothing else. No image and no sound leave the phone. Every phone has a “See the data” link that shows, live, each message it sends and receives, with a short guide to checking it yourself in your browser's own tools.

It is purposely plain, because it is a laboratory. What matters is what passes from one person to another without words, not how the screen looks. If yours needs something else, [tell us](/partners/).

## Opening soon

Both labs are open today, and both are early. Here is what is coming next.

- **In the Sound Lab:** translations reviewed by native speakers; the open research round, where you can add your experiment to the dataset if you choose; and chords from more songs and traditions, each one credited to its source.
- **In the Gesture Lab:** rooms for the places that register; a home for the research at one partner site; and the first open data.
- **Across both:** the open dataset itself, free to anyone, anywhere.

## What today is

A foundation, two labs, a gift and a question. The certificate is one piece of paper. The rest is the work it is for, and we would rather do that work with you.

Which would you try first: the sound of love, or the lab?

<div class="gx-share" id="gx-share">
  <p><b>Pass it on.</b> Send the gift to someone you love: <a href="/gift/">daxfoundation.org/gift</a>. Know a lab, a school, a college or a teacher-training program that should see the call? Send them this page.</p>
  <button type="button" data-share="/gift/" data-text="What does love sound like in your language? Make yours.">Share the gift</button>
  <button type="button" data-share="/writing/a-gift-and-an-open-call/" data-text="An open call for research into nonverbal communication in learning, from the DAX Foundation.">Share this page</button>
  <span class="gx-copied" id="gx-copied" role="status" aria-live="polite"></span>
</div>

## Sources

- DAX Foundation Research, "Formerly brunswicklab.com, now part of DAX Foundation Research": https://daxfoundation.org/metadax/research/#formerly-brunswicklab
- DAX Research, research.daxfoundation.org: https://research.daxfoundation.org/
- Re·UI, the research sampler, DAX Foundation Research: https://re.ui.research.daxfoundation.org/reui-start
- The "before" images are the daxfoundation.org home page as it stood on 4 November 2026. The "after" images are stills from the sampler's card scene, rendered across three screens.

<script>
  (function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // The lab: a fresh room per visitor, and the iframe only after a click.
    var base = 'https://re.ui.research.daxfoundation.org';
    var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    var bytes = window.crypto && window.crypto.getRandomValues ? window.crypto.getRandomValues(new Uint8Array(8)) : null;
    var tail = '';
    for (var i = 0; i < 8; i++) tail += chars[(bytes ? bytes[i] : Math.floor(Math.random() * 256)) % chars.length];
    var room = 'reui-sample-web-' + tail;
    var start = document.getElementById('gx-lab-start');
    if (start) start.href = base + '/reui-start?room=' + room;
    var lab = document.getElementById('gx-lab');
    var labButton = lab && lab.querySelector('button');
    if (labButton) labButton.addEventListener('click', function () {
      var frame = document.createElement('iframe');
      frame.src = base + '/reui?room=' + room + '&n=1&of=1';
      frame.title = 'The research sampler';
      frame.allow = 'autoplay; fullscreen';
      frame.setAttribute('allowfullscreen', '');
      lab.replaceChildren(frame);
      frame.focus();
    });

    // The card ballet: one frame at a time, steps and play/pause; plays only on screen.
    var ballet = document.getElementById('gx-ballet');
    if (ballet) {
      var items = ballet.querySelectorAll('li');
      var steps = ballet.querySelectorAll('[data-go]');
      var play = ballet.querySelector('.gx-play');
      var at = 0, timer = null, wanted = !reduce, visible = false;
      var show = function (n) {
        at = (n + items.length) % items.length;
        for (var k = 0; k < items.length; k++) {
          items[k].classList.toggle('is-on', k === at);
          items[k].setAttribute('aria-hidden', k === at ? 'false' : 'true');
          if (steps[k]) { if (k === at) steps[k].setAttribute('aria-current', 'step'); else steps[k].removeAttribute('aria-current'); }
        }
      };
      var sync = function () {
        var run = wanted && visible;
        if (run && !timer) timer = setInterval(function () { show(at + 1); }, 3200);
        if (!run && timer) { clearInterval(timer); timer = null; }
        play.setAttribute('aria-pressed', wanted ? 'true' : 'false');
        play.textContent = wanted ? 'Pause' : 'Play';
      };
      for (var s = 0; s < steps.length; s++) steps[s].addEventListener('click', function (e) {
        wanted = false; show(+e.currentTarget.getAttribute('data-go')); sync();
      });
      play.addEventListener('click', function () { wanted = !wanted; sync(); });
      for (var m = 0; m < items.length; m++) { var im = items[m].querySelector('img'); if (im) im.loading = 'eager'; }
      ballet.classList.add('is-live');
      show(0);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; sync(); }, { threshold: 0.4 }).observe(ballet);
      } else { visible = true; }
      sync();
    }

    // Pass it on: the system share sheet where there is one, else copy the link.
    var share = document.getElementById('gx-share');
    if (share) {
      var copied = document.getElementById('gx-copied');
      var buttons = share.querySelectorAll('[data-share]');
      for (var q = 0; q < buttons.length; q++) buttons[q].addEventListener('click', function (e) {
        var b = e.currentTarget;
        var link = new URL(b.getAttribute('data-share'), location.origin).href;
        var text = b.getAttribute('data-text');
        if (navigator.share) { navigator.share({ title: 'DAX Foundation', text: text, url: link }).catch(function () {}); return; }
        var done = function () { copied.textContent = 'Link copied: ' + link; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text + ' ' + link).then(done, function () { copied.textContent = link; });
        else copied.textContent = link;
      });
    }
  })();
</script>

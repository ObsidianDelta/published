# Films for jeyanandan.com

Studio: "I found my second Sasquatch" (Delta Studio, a division of Obsidian Delta). One film for every published
post on Jason's personal site. House rules: every picture is drawn by code (no footage, no stock, no video or
image model); Cora (a Cloudflare voice) reads; Skippy is never drawn as a human; the film opens with the studio's
"Blows its top" opener and ends on the Vitruvian figure with Jason's line "I'm a Being that just happens to be human."

## How a film is made

A film is one file, `films/<slug>.js`, that calls `FILM({...})`. `engine.js` turns it into `draw(t)`:
72,000 points of light that flow from one picture into the next, with words, threads and subtitles on top.
Lengths come from the voice clips, so a film file holds no times at all.

    node shoot.cjs info  <slug> wide            # the plan: beats and times (uses guessed lengths until voices exist)
    ./sheet.sh <slug> wide 2.5,8,14,20          # stills at those seconds -> st/sheet-<slug>-wide.jpg (look at it!)
    ./sheet.sh <slug> tall 2.5,8,14,20          # the same for a phone held upright (1080x1920)
    python3 lines.py <slug> > voice/<slug>.json # the lines for the voice workflow (branch jey-films)
    python3 times.py                            # after clips arrive in v/: measures them, writes times.js
    python3 score.py <slug>                     # music + voices -> out/<slug>.wav
    bash tail.sh <slug> wide <finished.mp4> <folder>   # moves the opener to the end, picture not encoded again
    ./render.sh <slug> wide                     # draws every frame, joins opener + film -> out/

## The film file

    FILM({slug:'post-slug', tag:'jt07-', key:50, major:false, title:'Post title', sub:'one line under it',
     beats:[ {say:'One or two sentences, spoken by Cora.', show:[parts], cam:{...}, bg:'navy', words:[...], ...}, ... ]})

- `slug` = the post's slug (file name in src/posts). `tag` = prefix of this film's voice clips, unique per film.
- `key` = MIDI note of the music's home (45 to 55); `major:true` for a brighter film.
- `title`, `sub`: the title card (first 5 seconds). The ending is automatic.

A **beat** is one spoken line and what is on screen while it is spoken:

- `say` the spoken text (straight apostrophes or curly, both fine; write numbers as words if they must be read a
  certain way). `cap` (optional) = the subtitle text if it must differ from what is spoken (e.g. say 'A.I.', cap '“AI”').
- `show` a list of parts (below). The points flow from the last picture into this one as the line starts.
- `then:[{on:'phrase', show:[...], cam:{...}, bg}]` a second (third...) picture inside the same beat; it arrives when
  `phrase` (a piece of `say`, exact spelling) is spoken. Use this in any beat longer than about 7 seconds.
- `cam:{d, x, y, yaw, pit, rol, orbit, push}` d = distance (1050 is normal: one unit is about one pixel of a 1920 frame;
  smaller = closer), x/y = where it looks, yaw/pit/rol in radians (keep under .4; a negative pit looks down from above), orbit = radians a second of slow
  turning (try .02 to .05 on anything with depth), push = how much it creeps in over the beat (default .06).
- `bg` the sky colour behind: 'navy', 'maroon', 'army', 'purple' (Jason's colours). Change it from beat to beat.
- `words:[{t:'big words', on:'phrase', x, y, z:size, c:'colour', i:true (italic), keep:n, until:'phrase', tall:{...}}]` words set in the
  site's serif, appearing when `phrase` is spoken, staying to the end of the beat (keep:1 = one beat longer). x,y are
  in the same units as the picture (0,0 = centre; y down; wide frame shows about x ±900, y ±420). z 60 to 260.
  '\n' breaks a line. Use them for the handful of words that carry the piece; not a transcript (subtitles do that).
- `labels:[{t,p:[x,y,z],on,c,z}]` small sans labels fixed to a place in the picture.
- `links:[{a:[x,y,z],b:[x,y,z],c:'gold',on:'phrase',bend:-120}]` a thread of light from a to b with beads running along it.
- `pulse:[{on:'phrase',c:'lilac',r:150,p:[x,y,z]}]` rings spreading from a point.
- `mood:'hit'` drums and a swell as the beat starts (use for 2 or 3 turning points only), 'rise' adds a running
  figure, 'warm' adds voices, 'still' thins the music to almost nothing. Default: a calm chord.
- `hold` seconds of quiet after the line (default .7; use 1.2 to 1.6 after a line that should land), `lead` before it.
- `sw` how wildly the points swirl on the way in (default 150; 400+ for an explosion).

A **part** is one shape made of a share of the points:

    {s:'shape', ...shape options, n:.3, at:[x,y,z], sc:1, rot:[rx,ry,rz], c:'lilac' or ['bone','rose'], a:.42,
     spin:.3, flow:[vx,vy,vz], wrap:2400, big:1.5, tall:{at:[..],sc:..}}

n = share of the points (parts without n share what is left; the rest is dust in the sky). a = brightness (dense
or small shapes need less, .25 to .35; thin lines more, .5 to .7). spin = turning about its own upright axis.
flow+wrap = the points stream in that direction and come round again (rain, tunnels, rivers). `tall:{}` replaces
values in the upright shape, where only about x ±600 is visible but y ±560: stack things instead of side by side.

Shapes (`s`):
ball{r} shell{r} dot{r} ring{r,w} hoop{r} (a ring lying flat) disc{r} delta{r} (Obsidian Delta's triangle)
galaxy{r,arms} vortex{r} helix{r,l,turns} tunnel{r,l} (set flow:[0,0,300], wrap = l, cam d 900) globe{r}
grid{cols,rows,dx,dy,dot} dots{pts:[[x,y,z,r,weight]]} poly{lines:[[[x,y],[x,y],...],...],w} line{from,to}
text{t,size,i} (a word made of points; keep it short, size 200+, a .5) icon{draw(x),size} being{h,pose:0|1}
crowd{cols,rows,dx,dz,h} flake{r,depth} tree{h,depth} spiral{r,turns} wave{w,d,amp,rows} stairs{count,step}
wall{cols,rows,bw,bh} heart{r,fill} bars{v:[0..1,...],bw,gap,h} rays{count,r,r0} box{w,h,d} field{w,h,d}
arc{r,a0,a1} cone{r,h} rings{count,r,flat} net{count,r}

`icon` is how you draw anything else: `draw` gets a canvas context for a 512x512 square, white stroke and fill
already set, round caps; draw with lineWidth 6 to 10 and it becomes points. Keep drawings simple and bold: a few
strokes, one line weight (Jason likes bare outlines). See films/everybody-texts-but-nobody-reads.js for a speech
bubble, a phone, a notebook, a clay tablet, an ear.

Colours: rose, maroon, blue, navy, green, army, lilac, purple, bone, gold, hot, ember, grey, white.

## Writing a film from a post

1. The spoken words are JASON'S OWN SENTENCES, lifted from the post. Choose the 12 to 16 that carry the piece, in
   his order, so that someone who never reads the post gets what it says and why it matters. You may cut a sentence
   at a comma or drop a clause; do not rewrite, add claims, or stitch halves of different sentences together.
   No "in this post"; the film stands alone. Total 1,300 to 1,500 characters across all beats (about two minutes).
   Each beat one to three sentences, under 240 characters. His swearing stays as written.
2. Rules that are not negotiable: never name Nico, Ellie or his mother/Mom (say nothing about family members by name);
   no superlatives about Jason; no "non-profit/charity" wording for the DAX Foundation; never the word "education"
   (his phrase is "enhancing learning globally"); no AI company or product names (Claude, Anthropic, OpenAI,
   ChatGPT...) on screen or spoken; no phone numbers; nothing from /t/ pages. If a chosen sentence breaks one, pick another.
3. Every beat gets a picture that MEANS the line, not decoration. Vary them: close and far, still and streaming,
   one big thing and many small things. At least 3 beats with real depth (tunnel, galaxy, globe, helix, crowd,
   orbit). Fill the frame: main shapes 450 to 700 units across. Change `bg` often.
4. Give most beats 1 or 2 `words`, the phrase a viewer should remember, timed with `on`.
5. Look at stills of EVERY beat, wide and tall, and fix what is unreadable, tiny, off-frame or overlapping
   (words over a bright shape are hard to read: move them above or below). Words must stay inside the frame:
   in wide, a z:110 word of 20 letters is about 900 units long.

## From drawing to the site, as it was done on 28 December 2026

1. Push `voice/*.json` (lines to speak), then `listen.txt`: a transcript lands in `heard.json` on `jey-films-voice`. Record a misread line again under its name plus a letter.
2. `times.py`, `score.py <film>`, `sound.sh <film>`: the finished sound, kept as `s/<film>.m4a` on `jey-films-voice`.
3. `mkjob.py <tag> <film> ...`, push `job.json`: the farm draws both shapes. Five or six films a run, about 35 minutes, about US$0.55 a film.
4. Push `finish.json` with that run's id and the films: the finished files land in `f/` on `jey-films-done`.
5. `look.sh <film>` for stills and loudness, copy to `public/films/`, list the film in `src/data/films.js`, build, `check.mjs`.

# The films of MetaDAX Studios

Three films, 27 December 2026. Everything is drawn by code: the front page's own light
(`src/lib/light/shaders.js`) with a camera, people and words added. Black and white, 30 pictures a
second, each film once wide (1920 x 1080) and once tall (1080 x 1920) for a phone held upright.

| Letter | Film | Address |
| --- | --- | --- |
| a | The ring, the dot and the delta | `/films/the-ring-the-dot-and-the-delta.mp4` |
| b | Before words | `/films/before-words.mp4` |
| c | It's just outs | `/films/its-just-outs.mp4` |

## Change one

Copy this folder somewhere else first; the work files are large.

1. Put beside it: `shaders.mjs` (a copy of `src/lib/light/shaders.js`), `light.bin` (from
   `public/figures/front/`), `font/InterDisplay-{Light,Medium,Bold}.otf` (Inter, OFL) and `v/` (the
   voice clips; they are in the project's files under `dax-foundation/films/source/v`).
2. `python3 figures.py <makehuman>/makehuman/data figures.bin` makes the people (MakeHuman, CC0).
3. `times.py` says when each phrase is spoken and what the subtitle reads: `python3 times.py`
   writes `cap-<letter>.js`. `film-<letter>.js` holds the pictures: `shots` (what, camera), `over` (words).
4. `node shoot.cjs still a 12,34.5 [tall]` draws single pictures into `st/`. Look at both shapes.
5. `python3 score.py a` makes the sound, `bash render.sh` draws (about 9 minutes a shape for all
   three on four processors), `bash encode.sh a <slug> <poster second>` makes the files in `out/`.

A new spoken line is a run of `narrate.yml` (voice cora), a line in `lines.json`, then `align.py`.

Cloudflare Pages takes no file over 25 MiB; `encode.sh` aims below that.

## The second batch, 28 December 2026

One film for each big piece on the site. Same light and the same two shapes, with a shorter path from
words to picture. `HOWTO.md` is the brief for drawing one.

| Letter | Address |
| --- | --- |
| d | `/films/a-record-not-a-wall.mp4` |
| e | `/films/what-we-tested.mp4` |
| f | `/films/what-a-person-brings.mp4` |
| g | `/films/turn-the-sound-off.mp4` |
| h | `/films/what-would-you-play.mp4` |
| n | `/films/the-record-that-stays-yours.mp4` |
| s | `/films/a-companion-of-your-own.mp4` |
| m | `/films/three-things-and-one-rule.mp4` |
| o | `/films/if-people-learn-where-you-are.mp4` |
| p | `/films/pick-your-chair.mp4` |
| k | `/films/part-of-you.mp4` |
| v | `/films/version-0-0-0-1.mp4` |
| x | `/films/the-teacher.mp4` |
| y | `/films/everybody-moves.mp4` |

1. `lines2.json` holds the spoken lines. Record them with `narrate.yml` (voice cora), put the clips in `v/`.
2. `python3 align2.py d` finds when each word is spoken. If it says BAD, listen: a word may be missing.
3. `films2.json` holds the pauses and the music's landings. `python3 plan2.py d` writes `cap-d.js`.
4. `film-d.js` holds the pictures and `kit.js` the things they are built from.
5. `python3 score2.py d` makes the sound, `render.sh` draws, `SIZE=12000 bash encode2.sh d <slug> <poster second>` joins them.
6. `python3 check.py <slug>` and `python3 flick.py out/<slug>.mp4` look for flashes, dark stretches and flicker.

x264's weighted prediction makes dark pictures flicker, so `encode2.sh` turns it off.

After a deploy, `node tap.cjs https://daxfoundation.org` taps every film on the live site, as a phone and as a mouse,
and says which ones really play.

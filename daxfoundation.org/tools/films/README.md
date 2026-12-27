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

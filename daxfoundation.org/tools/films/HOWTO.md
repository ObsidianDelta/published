# Making one MetaDAX Studios film (the pictures)

Work folder: /home/user/dax/films. Everything is drawn by code as points of light. Black and white only.

## What exists for your film (letter X)
- `lines2.json`: the spoken lines, keys X1..X10. The voice is recorded (`v/X*.mp3`) and timed (`words2.json`). DO NOT change the words.
- `cap-X.js` (made by `python3 plan2.py X`): `{CAP, dur, AT, END}`. `AT['X3']` = second clip X3 starts,
  `AT['X3.1']` = second its 2nd sentence/caption starts, `END['X3']` = second the clip ends. Run
  `python3 plan2.py X` to print every caption with its times. Subtitles are drawn by the engine.
- Gaps between clips: `films2.json` -> X -> gap. You may NOT edit films2.json (others write it). If you need
  a longer pause before a clip, say so in your final report.

## What you write
`film-X.js`, exporting `make(cap)`. Copy the structure of `film-d.js`, `film-e.js`, `film-f.js` (read all
three, and `kit.js`, `engine.js`, `ident.js`). Key facts:
- A shot = `{t, tr, k, cam, g, fade, gain, loose}`. `k` is a `Cloud` you build (max 200,000 points, max 24
  groups 0..23) or a built-in shape name: 'hole','fall','mark','sound','hand','rings','world','heart'.
  ('hand' = two hands reaching, 'sound' = a field of sound waves, 'heart' = a beating heart, 'world' = the
  Earth, 'rings' = memory rings, 'mark' = the Foundation's ring, dot and delta.) Clouds morph into each other over `tr` seconds.
- `g:(i,t)=>({x,y,z,s,l,r,d})` moves/scales/lights/rotates/scatters group i at time t. Build movable things at the origin.
- People: `cloud.person(name,{x,y,z,yaw,s,n,g,L})`, names: adult (standing), stuck (seated, head in hand),
  upright (seated child), guide (seated adult reaching), climb, elder (seated), listen (seated on floor), bat, hit.
  `info(name)` gives lo/hi/head/heart/wl/wr. Standing adult on floor fy: `y: fy - info('adult').lo[1]`.
- `kit.js`: box, frame, ring, orb, bead, floor, table, sheet, page, tick, cross, computer, plane, stars, head.
  Add new helpers to YOUR film file, not to kit.js (others are using it).
- Always start `shots` with `...ident()` (studio opening, 0 to 6.4 s), first own shot at t:6.4 with tr:.01
  and a fade-in, and end with `endShot(tE)` + `endType(t,tE+1.2,'<film title>')`, tE = END[last clip]+.6,
  `out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)`.
- Titles over the picture: `type(str,W/2,y,size,alpha)`; `head(T,W,H)` gives the top position. Keep them short.
- Two shapes: wide 1920x1080 and tall 1080x1920 (`TALL`). Both must look right: nothing cut off, nothing
  under the subtitles (bottom 20%) or over the title (top 20%), subject filling a good part of the frame.

## Check it (cheap, do it often)
`node shoot.cjs still X 9,20,33.5` writes st/X-9.jpg ...; add ` tall` for st/XT-9.jpg.
`python3 sheet.py st/X-sheet.jpg 6 420 st/X-9.jpg ...` makes one contact sheet (tall: `6 330`). Look at it with Read.
Look at 12+ moments in each shape, including each moment something should light up or move.
Do NOT run make.sh, render.sh or encode.sh (the full render is queued by the lead). Do not run score2.py either.

## Rules of this studio and site (hard)
- Black and white. Drawn by code only: no photos, footage, stock, AI images.
- Nobody real is shown or named. No company names. A companion/AI is NEVER drawn as a person: use a light, an orb with rings.
- Never the words non-profit, charity, education, "help" for the Constraint Protocol (say partners), "boundary".
- On-screen text must say only what the spoken lines or the published page say. No new claims, numbers or dates.
- Make it epic: big camera moves, depth, light that arrives on the word it belongs to, one clear idea a shot,
  a new picture at least every 8 to 10 seconds. The viewer loved: beaded threads of light, flying down a
  tunnel into a bright point, the Earth, people made of points.

## Report back
The file name, the 3 best poster seconds, a list `hits` (moments for a musical landing, as AT keys, max 3),
`bells` (AT keys of small accents, max 6), anything you could not get right.

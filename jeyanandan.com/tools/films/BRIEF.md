# Brief for a film writer

You are writing ONE short film (about two minutes) for one post on Jason Jeyanandan's personal site,
jeyanandan.com. The film will go live on the public site under the post's title. Work in /home/user/jf.

Read first, in this order:
1. /home/user/jf/README.md (the whole thing: how a film file works, shapes, rules)
2. /home/user/jf/films/everybody-texts-but-nobody-reads.js (a finished film, your pattern)
3. your post, whole: /home/user/skippy/views/jeyanandan/src/posts/<slug>.md

Then write /home/user/jf/films/<slug>.js. Your slug, tag, key and major are given below; use them exactly.

Do:
- Pick Jason's own sentences (README "Writing a film from a post"). 12 to 16 beats, 1,300 to 1,500 characters of
  `say` in total. Check the count with:  python3 lines.py <slug> | python3 -c "import json,sys;L=json.load(sys.stdin);print(len(L),sum(len(x['text']) for x in L))"
- `say` is read by a text-to-speech voice: no markdown, no links, no brackets, no asterisks. Spell out anything it
  would stumble on ("v0.51" -> "version zero point five one"; "AI" -> "A.I."; "DAX" is said as a word, leave it).
  Use `cap` for the subtitle when the spoken spelling would look odd on screen.
- Give every beat a picture that means the line. Invent drawings with `icon` freely. Use depth and motion.
- Make contact sheets and LOOK at them (Read the jpg): one still in the middle of every beat, wide and tall:
    cd /home/user/jf && node shoot.cjs info <slug> wide     # NODE_PATH must be set: export NODE_PATH=$(npm root -g)
    ./sheet.sh <slug> wide t1,t2,...   ->  st/sheet-<slug>-wide.jpg
    ./sheet.sh <slug> tall t1,t2,...   ->  st/sheet-<slug>-tall.jpg
  Also look at a few stills taken 0.5 s after a word's `on` time, to see the words. Fix and repeat until every
  beat reads clearly in both shapes (add `tall:{}` overrides where the upright frame cuts things off).
  The machine is busy: stills may take a few seconds each. Don't run anything else heavy.
- When done: python3 lines.py <slug> > voice/<slug>.json

Don't:
- Don't edit engine.js, README.md, shoot.cjs, any other film, or anything under /home/user/skippy. Don't git commit
  or push. Don't start renders (render.sh) or score.py. If the engine lacks something you need, work around it
  and tell me in your report.
- Don't put Jason's phone number, any person's private details, or AI company/product names in the film.
- Don't praise Jason. Third-person hype is out; the words are his own sentences.

Report back (short): the beat count and character count; the list of `say` lines in order; any sentence you
changed beyond cutting; anything in the post that touches a rule (family names, charity wording, "education",
company names) and how you handled it; any engine problem.

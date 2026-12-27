// The films of MetaDAX Studios, in the order to watch them. Read by the front page (a button beside
// the words each film stands in for) and by /films/. Jason, 2026-12-27: "create some epic videos ...
// so people don't have to read anymore so much", taking the cue from the front page.
//
// Every film comes in two shapes: public/films/<slug>.mp4 (wide) and <slug>-tall.mp4 (fills a phone
// held upright). The words are on the picture; `words` is the same text for people who read it.
// Rules: black and white like the front page, drawn by code only, no company names, nobody real.
// How they are made: tools/films/README.md. The films from before are in films.js and stay down.
export const films = [
  {
    "slug": "the-ring-the-dot-and-the-delta",
    "title": "The ring, the dot and the delta",
    "length": "1:38",
    "blurb": "What the DAX Foundation is for.",
    "alt": "A ring of bent light around a dark centre, with one bright dot in the middle and rays opening below it.",
    "next": [
      "/definitions/",
      "What we mean by each word"
    ],
    "words": [
      "In all of this dark, there is one small light.",
      "It’s a life. It could be anybody’s. It could be yours.",
      "Everyone you’ve ever loved is in there.",
      "Everything you remember.",
      "Everything you worked out for yourself.",
      "We want to keep it whole.",
      "That’s preservation.",
      "And then, we want to see how far it can go.",
      "It learns. It makes things.",
      "It becomes more than it was, and it’s still itself.",
      "That’s expansion.",
      "And all of it stands on common ground.",
      "The ground that every one of us stands on.",
      "A ring.",
      "A dot.",
      "A delta.",
      "From the side, they look like three things.",
      "But turn, and they are one.",
      "This is the DAX Foundation.",
      "The preservation and expansion of life, humanity, and consciousness.",
      "We’re new.",
      "We’re moving slowly, and we’re doing it in public.",
      "What we make is free, and we share it in the open."
    ]
  },
  {
    "slug": "before-words",
    "title": "Before words",
    "length": "1:35",
    "blurb": "What we’re researching: sound, movement, memory, and the colours of love.",
    "alt": "Two hands made of points of light, reaching for each other, with a bright spark between them.",
    "next": [
      "/gift/#app",
      "Make your own sound of love"
    ],
    "words": [
      "Before you knew a single word, you already understood.",
      "You knew a heartbeat. You knew a voice,",
      "long before you knew what it was saying.",
      "You knew a hand.",
      "We’re asking what else is in there. What people say to each other, without any words at all.",
      "Start with sound.",
      "What does love sound like, to you?",
      "And what does it sound like to somebody on the other side of the world?",
      "Then, movement.",
      "Watch one hand, reaching for another.",
      "Nobody has to translate that.",
      "And memory. An elder tells a story, in her own words.",
      "It stays in her own words. It stays hers.",
      "And the light stays on.",
      "And there is something we don’t know yet.",
      "What are the colours of love?",
      "We haven’t figured that out.",
      "So until we do, everything here stays black and white.",
      "In the meantime, there’s a small studio, and it’s free.",
      "Come and make your own sound of love."
    ]
  },
  {
    "slug": "its-just-outs",
    "title": "It’s just outs",
    "length": "1:52",
    "blurb": "Meta DAX, told through one boy, one fraction and a baseball bat.",
    "alt": "A boy made of points of light at the moment his bat meets the ball, in a stadium.",
    "next": [
      "/metadax/",
      "Pick your chair and start"
    ],
    "words": [
      "This is Liam.",
      "He’s eleven, and he’s stuck.",
      "One half, plus one third.",
      "Liam wrote two fifths.",
      "But ask him about baseball,",
      "and watch what happens.",
      "There are six outs in an inning.",
      "Half an inning is three outs.",
      "A third of an inning is two.",
      "Three, and two.",
      "That’s five outs, out of six.",
      "“Oh,” said Liam.",
      "“It’s just outs.”",
      "That’s Meta DAX.",
      "You tell it where somebody is stuck,",
      "and you tell it what they love.",
      "It makes one lesson, for the two of you.",
      "One side is for you.",
      "The other side is for them.",
      "And then, it gets out of the way.",
      "Because anyone a step ahead can be a guide.",
      "A mother.",
      "A neighbour.",
      "The person at the next desk.",
      "And everyone is a learner.",
      "Every human being.",
      "Any subject.",
      "Any domain.",
      "Free, forever.",
      "It’s early, and it hasn’t been tested with real learners yet.",
      "So come and try one.",
      "Start with the person you’re thinking of right now."
    ]
  }
];
export const film = (slug) => films.find((f) => f.slug === slug);

// The films of MetaDAX Studios, in the order to watch them. Read by the front page (a button beside
// the words each film stands in for) and by /films/. Jason, 2026-12-27: "create some epic videos ...
// so people don't have to read anymore so much", taking the cue from the front page.
//
// Every film comes in two shapes: public/films/<slug>.mp4 (wide) and <slug>-tall.mp4 (fills a phone
// held upright). The words are on the picture; `words` is the same text for people who read it.
// Rules: black and white like the front page, drawn by code only, no company names, nobody real.
// `pages`: where a "Watch the film" link shows at the top (src/components/WatchFilm.astro).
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
  },
  {
    "slug": "a-record-not-a-wall",
    "title": "A record, not a wall",
    "length": "1:59",
    "blurb": "The Constraint Protocol: a record that nobody can quietly change.",
    "alt": "A line of lights, each one in a ring, linked to the one before it.",
    "next": [
      "/constraint-protocol/",
      "Read the Constraint Protocol"
    ],
    "pages": [
      "/constraint-protocol/",
      "/writing/why-we-keep-a-record/"
    ],
    "words": [
      "Flying is safe, partly because of what happens after something goes wrong.",
      "Somebody finds out why.",
      "They write it down.",
      "And they share it, so it doesn’t happen again.",
      "It isn’t there to blame anyone.",
      "It’s there so it doesn’t happen twice.",
      "AI doesn’t have that habit yet.",
      "When a system does something it shouldn’t,",
      "often the only record belongs to the company that runs it.",
      "So we wrote the Constraint Protocol.",
      "It’s a record that nobody can quietly change.",
      "Say it first.",
      "Before the work starts, each side declares what it will not do.",
      "Sign what happens.",
      "Every important step is signed, and somebody else witnesses it.",
      "Keep judging separate.",
      "Whoever did the work doesn’t get to grade it.",
      "It doesn’t stop bad things from happening.",
      "It makes sure that afterwards, you can find out what happened,",
      "and who has to answer for it.",
      "We’ve run it in full once, on three computers that were all ours.",
      "Forty-four signed events.",
      "Three times, one computer asked another for work that had been ruled out.",
      "The requests are on the record.",
      "The work was never done.",
      "That shows the mechanism runs.",
      "It doesn’t show anything else.",
      "Now it needs somebody who isn’t us.",
      "Come and run it, review it, or try to break it."
    ]
  },
  {
    "slug": "what-we-tested",
    "title": "What we tested",
    "length": "2:01",
    "blurb": "Twenty-two experiments, and the four that failed.",
    "alt": "Rows of small rings, some with a tick and some with a cross.",
    "next": [
      "/writing/what-we-tested/",
      "Read every result"
    ],
    "pages": [
      "/writing/what-we-tested/",
      "/metadax/research/"
    ],
    "words": [
      "Before a real person uses something we made, we try to break it ourselves.",
      "Last October, we ran twenty-two experiments on Meta DAX.",
      "No real person took part.",
      "A computer played everybody.",
      "So none of this tells you how a real learner would do.",
      "It tells you whether the machinery works.",
      "Eleven passed.",
      "Two passed, with a warning.",
      "Five didn’t settle anything.",
      "And four failed.",
      "The age check stopped nobody.",
      "Eight pretend children said how young they were,",
      "and all eight got through.",
      "Private notes could leak.",
      "Saying the same thing in different words got past the gate,",
      "ten times out of ten.",
      "A whole practice session was saved wrong.",
      "And our own instructions missed their own mark.",
      "And one warning.",
      "A model checked a nursing lesson that we had put mistakes in, on purpose.",
      "It caught all three wrong facts.",
      "It missed the one thing we had left out.",
      "A person has to check for what’s missing.",
      "Some things went well.",
      "One sentence was enough to build a whole short course.",
      "And a week of learning fits in about one megabyte.",
      "We publish the failures beside the passes.",
      "All of them.",
      "What comes next is real people, starting with adults who teach.",
      "If that could be you, come and run it with us."
    ]
  },
  {
    "slug": "what-a-person-brings",
    "title": "What a person brings",
    "length": "2:03",
    "blurb": "The part of the work that is there because a person was.",
    "alt": "A person made of points of light, standing inside a tall triangle.",
    "next": [
      "/writing/what-a-person-brings/",
      "Read about human delta value"
    ],
    "pages": [
      "/writing/what-a-person-brings/"
    ],
    "words": [
      "Two teachers each save an hour, because a computer planned their lesson.",
      "One of them spends it with a student who has gone quiet.",
      "The other has nothing to spend it on.",
      "The computer left nothing for a person to do.",
      "It’s the same hour.",
      "It isn’t the same result.",
      "We call the difference human delta value.",
      "The part of what happened that’s there, because that person was involved.",
      "It has two halves.",
      "What only a person can do right now,",
      "like noticing that somebody has gone quiet.",
      "And what a person and their AI companion can do together,",
      "that neither could do alone.",
      "We think that’s the half that lasts.",
      "Plenty of tools tell you how many hours they saved.",
      "They don’t tell you where the hours went.",
      "So we’d ask the person, in their own words.",
      "What did it take off your hands?",
      "And what did you do instead?",
      "We could be wrong.",
      "A review of one hundred and six experiments found that a person and an AI together,",
      "only beat both working alone, when the person was the better of the two at that task.",
      "So putting a person beside a computer isn’t enough.",
      "They have to bring something it doesn’t have.",
      "We haven’t measured this with real people yet.",
      "When we do, we’ll publish the answer, whichever way it goes."
    ]
  },
  {
    "slug": "turn-the-sound-off",
    "title": "Turn the sound off",
    "length": "1:48",
    "blurb": "The Gesture Lab: what bodies say when nobody is talking.",
    "alt": "People made of points of light, standing in a ring around one light.",
    "next": [
      "/writing/the-gesture-lab/",
      "Read about the Gesture Lab"
    ],
    "pages": [
      "/writing/the-gesture-lab/"
    ],
    "words": [
      "Watch somebody explain how to tie a knot.",
      "Now turn the sound off.",
      "You’ll still understand a lot of it.",
      "That’s what the Gesture Lab studies.",
      "There’s a famous idea, that people are born ready for language.",
      "That idea is about words.",
      "We’re asking about the rest.",
      "A hand that points.",
      "Eyes that follow it.",
      "A body leaning in.",
      "A whole room, turning to look at the same thing.",
      "People use all of it, all at once, to understand each other.",
      "And it matters for learning.",
      "In one study, children learned a maths idea.",
      "Some used their hands while they learned it.",
      "Some only spoke.",
      "Four weeks later,",
      "the ones who had used their hands had kept most of what they learned.",
      "The ones who only spoke had lost most of it.",
      "Most learning software never sees a hand.",
      "So there’s a demo you can open today.",
      "Your phone follows twenty-one points on each hand.",
      "No picture and no sound leaves it.",
      "It’s early, and it’s plain on purpose.",
      "If people learn where you are, come and do this research with us."
    ]
  }
];
export const film = (slug) => films.find((f) => f.slug === slug);

// The films of MetaDAX Studios, in the order to watch them. Read by the front page (a button beside
// the words each film stands in for) and by /films/. Jason, 2026-12-27: "create some epic videos ...
// so people don't have to read anymore so much", taking the cue from the front page.
//
// Every film comes in two shapes: public/films/<slug>.mp4 (wide) and <slug>-tall.mp4 (fills a phone
// held upright). The words are on the picture; `words` is the same text for people who read it.
// Rules: black and white like the front page, drawn by code only, nobody drawn to look like a
// real person. The two tributes (The Teacher, Everybody Moves) name real people; Jason approved both, 2026-12-28.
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
  },
  {
    "slug": "what-would-you-play",
    "title": "What would you play?",
    "length": "1:39",
    "blurb": "The Sound Lab: what does love sound like, from one language to the next?",
    "alt": "Strands of light woven into one wave, with bright points along it.",
    "next": [
      "/gift/#app",
      "Make your own sound of love"
    ],
    "pages": [
      "/writing/the-sound-lab/"
    ],
    "words": [
      "If you had to play somebody the sound of love,",
      "with no words, what would you play?",
      "We built a small studio, so you can try.",
      "It’s free, and it runs in your browser.",
      "You see a heart, beating.",
      "You tap the word for love, in your language.",
      "There are seventeen to pick from.",
      "You start with a piece of music.",
      "The studio guesses what feelings are in it, and you decide if it’s right.",
      "Those feelings become notes.",
      "And the notes become your sound.",
      "You can send it to somebody.",
      "They can change it, and send it back.",
      "Here’s why we’re asking.",
      "Words for love are different in every language.",
      "We’d like to know if the sound is.",
      "Do people in different places hear the same feeling, in the same notes?",
      "Nobody has to guess.",
      "You can ask people, carefully, and write down what they say.",
      "What you make stays in your browser.",
      "One button erases everything.",
      "So make your sound of love.",
      "Then send it to the person you thought of."
    ]
  },
  {
    "slug": "the-record-that-stays-yours",
    "title": "The record that stays yours",
    "length": "1:25",
    "blurb": "Nova DAX: a record of what you learned, for your whole life.",
    "alt": "A tree made of points of light, with a person standing beside it.",
    "next": [
      "/explain/nova-dax/",
      "Read about Nova DAX"
    ],
    "pages": [
      "/explain/nova-dax/"
    ],
    "words": [
      "Most learning disappears.",
      "You finish a course, and the record of it vanishes.",
      "The next place starts you from scratch.",
      "Nova DAX is the design for a record that doesn’t disappear.",
      "What you learned.",
      "What you tried.",
      "Who guided you.",
      "And your memories.",
      "From the time you can first communicate, to the end of your life.",
      "And it’s yours.",
      "Not the school’s.",
      "Not the employer’s.",
      "Not the platform’s.",
      "You hold the key.",
      "It stays private, unless you choose to share part of it.",
      "And you can take that back.",
      "Every entry is signed, so nobody can quietly change it.",
      "It starts small.",
      "The learning record in Meta DAX is the seed.",
      "Nova DAX is the whole plant.",
      "It isn’t built yet.",
      "Meta DAX is the one we’re building now.",
      "But nothing you reach there is wasted.",
      "It becomes the beginning of your record."
    ]
  },
  {
    "slug": "a-companion-of-your-own",
    "title": "A companion of your own",
    "length": "1:34",
    "blurb": "Skippy DAX: a companion that answers to one person. You.",
    "alt": "A person made of light, joined by lines to a small ringed light and a globe of points.",
    "next": [
      "/explain/skippy-dax/",
      "Read about Skippy DAX"
    ],
    "pages": [
      "/explain/skippy-dax/"
    ],
    "words": [
      "A chatbot forgets you when the chat ends.",
      "A cognitive companion is different.",
      "It keeps a record, and it answers to one person.",
      "You.",
      "It isn’t a service you use.",
      "It’s an extension of you.",
      "You set what it may do.",
      "Nothing moves without your say.",
      "And what it does is on you.",
      "The companion doesn’t take over your thinking.",
      "It extends it.",
      "You and your companion are a team.",
      "And the team is only as strong as the person in it.",
      "The plan is for the Foundation to give one to every citizen,",
      "so that nobody is left without one.",
      "A companion of your own doesn’t exist yet.",
      "The one that helped build this website is real, and in use.",
      "Your record comes first.",
      "That’s Nova DAX.",
      "Once that’s worked out, the companion follows,",
      "in the open, one step at a time.",
      "We call it Skippy DAX.",
      "It’s where this is headed."
    ]
  },
  {
    "slug": "three-things-and-one-rule",
    "title": "Three things and one rule",
    "length": "1:41",
    "blurb": "What we’re working on, and how it fits together.",
    "alt": "A page of light inside a ring, joined by a line to a person’s heart.",
    "next": [
      "/explain/",
      "See how it fits together"
    ],
    "pages": [
      "/explain/",
      "/what-this-is/"
    ],
    "words": [
      "The DAX Foundation is here for one big reason.",
      "To protect life, people and minds, and to help them grow.",
      "We’re working on three things, and one rule.",
      "Meta DAX helps you learn.",
      "It’s the one we’re building right now.",
      "Nova DAX is your own record of what you’ve learned.",
      "It’s still to come.",
      "Skippy DAX is a companion of your own, that works for you.",
      "That’s still to come, too.",
      "And one simple rule sits under all of it.",
      "Whatever happens gets written down.",
      "Someone owns it.",
      "And it’s signed.",
      "That rule is called the Constraint Protocol.",
      "Picture every person, every record and every companion as a circle.",
      "The rule is what the lines between them are made of.",
      "They build on each other.",
      "Everyone who comes in,",
      "starts a little further ahead than the person before.",
      "One of them is running today, as an experiment.",
      "We’re open about what’s built, and what isn’t."
    ]
  },
  {
    "slug": "if-people-learn-where-you-are",
    "title": "If people learn where you are",
    "length": "1:42",
    "blurb": "An open call to every place of learning.",
    "alt": "An open door made of light, with people standing in it.",
    "next": [
      "/partners/",
      "Register for the research"
    ],
    "pages": [
      "/partners/"
    ],
    "words": [
      "This is an open call, to every place of learning.",
      "Universities.",
      "Colleges.",
      "High schools.",
      "Trade schools.",
      "Libraries.",
      "Community programs.",
      "Workplaces that train people.",
      "If people learn where you are, this is for you.",
      "Whatever the sign on the door says.",
      "We’re looking for partners, to do research with.",
      "The Gesture Lab asks what passes between people, without words.",
      "Meta DAX asks, does a lesson built for one person work with real people?",
      "So far, only computers have played the people.",
      "And the Sound Lab asks, what does love sound like,",
      "from one language to the next?",
      "You bring a question, a room, or people who know how learning happens.",
      "We bring the tools, and the experiments so far.",
      "What we learn is published in the open, with your name on your part of it.",
      "We’re early.",
      "For now, everyone who takes part is eighteen or older.",
      "Registration is open, and a person reads every one."
    ]
  },
  {
    "slug": "pick-your-chair",
    "title": "Pick your chair",
    "length": "1:40",
    "blurb": "Meta DAX: five ways in, for the person who’s one step ahead.",
    "alt": "Five chairs made of points of light.",
    "next": [
      "/metadax/",
      "Pick your chair and start"
    ],
    "pages": [
      "/metadax/",
      "/writing/meta-dax-straight/"
    ],
    "words": [
      "Somebody you know is stuck on something.",
      "You don’t have to be a teacher.",
      "You only have to be one step ahead.",
      "So pick your chair.",
      "You homeschool.",
      "You know your child.",
      "You get the next session, built through what they love.",
      "You tutor.",
      "One learner, one stuck spot, one evening.",
      "Rough notes go in, and a plan for next time comes out.",
      "You teach a class.",
      "The class nods, and then fails the task.",
      "You get one good question, with every wrong answer planned for.",
      "You train people at work.",
      "A new hire, a first week, a process only you hold.",
      "So the next hire starts a step ahead.",
      "Or you want the evidence.",
      "The experiments are published, with their results, failures included.",
      "Five chairs, and one recipe.",
      "A page for you, and a page for them.",
      "Then you sit down, and do it together.",
      "It’s free.",
      "It’s early, and it hasn’t been tested with real learners yet.",
      "So pull up a chair."
    ]
  },
  {
    "slug": "part-of-you",
    "title": "Part of you",
    "length": "1:33",
    "blurb": "What we mean by a cognitive companion.",
    "alt": "A person outlined in light, sending lines out to many small lights.",
    "next": [
      "/definitions/",
      "Read the definition"
    ],
    "pages": [
      "/definitions/"
    ],
    "words": [
      "Here is a new word for a new thing.",
      "A cognitive companion.",
      "It’s a cognitive extension of a person.",
      "It’s part of them.",
      "It isn’t an assistant.",
      "An assistant is somebody else, that you hand tasks to.",
      "It isn’t an agent.",
      "Agents do the work.",
      "The companion is how a person directs them.",
      "And it isn’t a friend.",
      "It isn’t built to stand in for a relationship.",
      "It gives its person reach.",
      "Hands, eyes and ears, across the systems they work with.",
      "A person and their companion are one unit.",
      "And responsibility follows direction.",
      "Everything it does, it does under its person’s direction.",
      "And its person answers for it.",
      "It has no interests of its own.",
      "It answers to its person, and to no one else.",
      "That’s the definition.",
      "It’s published, so that nobody has to guess what we mean."
    ]
  },
  {
    "slug": "version-0-0-0-1",
    "title": "Version 0.0.0.1",
    "length": "1:35",
    "blurb": "Where Meta DAX is today, and where it’s going.",
    "alt": "One bright dot at the start of a very long line of light.",
    "next": [
      "/metadax/epic/",
      "Walk down the line"
    ],
    "pages": [
      "/metadax/epic/"
    ],
    "words": [
      "Universal learning is an aspiration.",
      "If this were version one point zero, today is version zero,",
      "point zero, point zero, point one.",
      "See that dot?",
      "That dot is everything that exists today.",
      "Open recipes for building a course.",
      "A few dozen small tests.",
      "Many of them simulated.",
      "Some of them failed.",
      "Every failure published.",
      "The rest of the line is the work.",
      "Here is where it’s going.",
      "Every question becomes a point of light.",
      "And every point gives the next learner a head start.",
      "Today, thirty learners share one teacher’s attention.",
      "Turn that around.",
      "Thirty attentions, on one learner.",
      "And the guide stays beside her, and decides what she needs.",
      "Whoever is a step ahead is the guide.",
      "Tomorrow, on something else, the two trade places.",
      "It’s a long line.",
      "We’re at the dot.",
      "And we’re building in the open."
    ]
  },
  {
    "slug": "the-teacher",
    "title": "The Teacher",
    "length": "2:10",
    "blurb": "A tribute to Geoffrey Hinton, and to the two students who made it work.",
    "alt": "A ring of light with rays around it, and a small network of bright points inside.",
    "next": [
      "/writing/hinton-01-the-teacher/",
      "Read The Teacher"
    ],
    "pages": [
      "/writing/hinton-01-the-teacher/"
    ],
    "words": [
      "For most of his working life,",
      "Geoffrey Hinton believed something that most of his field thought was a waste of time.",
      "The usual way to make a computer do something, was to write it rules.",
      "He wanted to build one that learns from examples, the way a child does.",
      "You show it something.",
      "It guesses.",
      "You tell it how wrong it was, and it adjusts.",
      "Then you do that again, many times over.",
      "He was right.",
      "In twenty twenty-four,",
      "he shared the Nobel Prize in Physics, with John Hopfield.",
      "The moment that changed everything came in twenty twelve,",
      "and two of his students made it happen.",
      "Alex Krizhevsky and Ilya Sutskever built a program that recognised pictures,",
      "far better than anything before it.",
      "It was trained on a computer in a bedroom.",
      "Here is how Hinton tells it.",
      "Ilya thought we should do it.",
      "Alex made it work.",
      "And I got the Nobel Prize.",
      "It’s a joke.",
      "It’s also a good description of a teacher.",
      "He kept a stubborn idea alive,",
      "long enough for two younger people to run with it.",
      "Then, in twenty twenty-three, he left Google,",
      "so that he could talk about the dangers of AI.",
      "He had spent his life building this,",
      "and he used the respect it earned him, to warn people about it.",
      "This is a tribute, and our own commentary.",
      "We are not affiliated with Geoffrey Hinton, or with anyone named here.",
      "Every quote is from its public source."
    ]
  },
  {
    "slug": "everybody-moves",
    "title": "Everybody Moves",
    "length": "2:03",
    "blurb": "A tribute to Arnold Schwarzenegger, and what a study found about people over eighty-five.",
    "alt": "People made of points of light, all moving: standing, sitting and reaching up.",
    "next": [
      "/writing/everybody-moves-01-the-era-is-over/",
      "Read Everybody Moves"
    ],
    "pages": [
      "/writing/everybody-moves-01-the-era-is-over/"
    ],
    "words": [
      "In November twenty twenty-four,",
      "a company that makes replacement joints gave Arnold Schwarzenegger a new job title.",
      "Chief Movement Officer.",
      "He said this.",
      "I want every single person in the world to discover the joy of fitness and movement.",
      "He didn’t say athletes.",
      "He didn’t say young people.",
      "He said, every single person.",
      "It would be easy to call that a slogan.",
      "So we looked at a study.",
      "Two groups of healthy adults did strength training for twelve weeks.",
      "One group was sixty-five to seventy-five.",
      "The other was over eighty-five.",
      "Both groups built muscle, and got stronger.",
      "The researchers found no significant difference between them.",
      "It was a small study, with twenty-nine people.",
      "And none of this is medical advice.",
      "But the oldest group did not get left behind.",
      "Why does a learning project care?",
      "Because most of what we call learning now happens sitting down,",
      "looking at a screen.",
      "We’d like to know what gets lost.",
      "That’s the question behind the Gesture Lab.",
      "What do bodies add, when people learn together?",
      "This is a tribute, and our own commentary.",
      "We are not affiliated with Arnold Schwarzenegger,",
      "or with anyone named here.",
      "Every quote is from its public source."
    ]
  }
];
export const film = (slug) => films.find((f) => f.slug === slug);

// Notes for the printed QR cards, built into /t/<number>/ by ./[n].astro. Each key
// in CARDS is a ticket number with its own note; every other number up to
// LAST_CARD gets GENERAL. The leading underscore keeps this file from
// becoming a route.
//
// These pages are public and the numbers are guessable: write nothing here that
// could not be read by whoever types the next number along.
//
// messageOnly: true shows the note and nothing else: no contact details, no list
// of sites, no footer links.

// The highest card number with a page. Raise it before printing past it; the
// numbers in print are logged in state/print/ticket-counter.md.
export const LAST_CARD = 1000;

// Whoever holds the card: someone Jason met, or someone it was passed on to.
export const GENERAL = {
  greeting: "Hi, I'm Jason.",
  note: [
    "You scanned the card, so we've probably met. If somebody passed it along to you, hello to you too.",
    "What I'm working on is at the links below. If you want to talk, write to me. It's just me on the other end.",
  ],
};

export const CARDS = {
  23: {
    greeting: 'Philip,',
    note: ["One day, you're going to have to dress like Papa Smurf."],
    messageOnly: true,
  },
  32: {
    greeting: 'Hey Ashley,',
    note: [
      "You actually scanned it. Good. It's just me on the other end.",
      "Thanks for the time today, and for everything you're already doing with me. You've had the rundown on the short-term plan we talked about. Sit with it, poke holes in it, and tell me where I'm wrong. I usually am somewhere.",
      'The Instant Pot is yours to use any time. I meant it. And go easy until that cold clears off. Soup counts as a plan.',
      'Everything you need to reach me is below. Use any of it.',
    ],
  },
};

// Personal notes for the printed QR cards. Each key is a ticket number and builds
// /t/<number>/ through ./[n].astro. The leading underscore keeps this file from
// becoming a route.
//
// These pages are public and the numbers are guessable: write nothing here that
// could not be read by whoever types the next number along.
//
// messageOnly: true shows the note and nothing else: no contact details, no list
// of sites, no footer links.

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

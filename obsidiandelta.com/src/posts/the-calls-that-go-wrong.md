---
title: "1,315 calls that go wrong"
subtitle: "Why the phone isn't open to partners yet"
description: "Before a partner puts our phone agents in front of a client, we run 1,315 simulated calls in which something goes wrong. What they found, what is fixed, and what still isn't."
date: 2026-12-26
draft: false
by: jason
partners: true
film:
  src: /videos/trying-to-break-it.mp4
  poster: /videos/trying-to-break-it-poster.jpg
  seconds: 78
  title: "Trying to break it"
  alt: "A wall of small telephones. Many are lit red, under the words: 713 calls with a fault, out of 1,315."
  note: "The numbers in it are from 24 and 25 December 2026."
related:
  - /blog/the-phones-never-stopped/
  - /blog/ninety-instances-three-humans/
  - { url: /partners/, label: "The partner program" }
---
If you put our system in front of your client and it breaks, your client doesn't call me. They call you. So before I ask you to put your name on it, you should know how we test it, and what is still broken.

## The calls

We have a set of 1,315 simulated calls, and in every one of them something goes wrong. The engine hangs. A name is misheard. The answer comes back empty. Somebody stays on the line and never hangs up. No real person is on any of these calls. It's our code on both ends, and we can run all of them again whenever we change something.

Early on, 713 of the 1,315 showed a fault. We fixed what we found and ran them again: 190, then 139, then 133. That's where the film stops. The last run I have, from 25 December, shows 123.

That isn't zero, and it's a big part of why the AI phone and concierge are not open to partners' clients.

## Checking the tests

A test that always passes tells you nothing. So we also break our own code on purpose, one piece at a time, and look at whether the tests notice. The film says 15 out of 15. We have since added two more, and they noticed all 17.

Then there is the question every client will ask you: can one customer hear another customer's business? We ran 5,400 random actions by made-up partners, companies and customers, all at the same time, and looked for anything that crossed from one to another. Nothing did.

Simulated calls only go so far, so some runs use the real engine and the real model. One of those caught a phone agent losing the notes it had just taken. The simulations had missed it.

## The one that would have caught you

On Christmas Day we had a made-up partner walk the whole road in a real browser, from the form on our website to a finished site for a made-up bakery. The partner's assistant, the mailbox and the hosting company were played by stand-ins. The rest was our own code.

Near the end, the partner used the wrong kind of key. Nothing went live, which was right. But our page told them to wait a minute and try again, which was wrong. Waiting would never have fixed it. A real partner would have sat there, waited, and thought it was their own fault.

We fixed it the same day. Now the page says which key it needs.

I like that one more than the big numbers. Nobody's phone line went down. It was one bad sentence, and it would have cost somebody an evening.

## What this means for you

Websites are open to partners now. The AI concierge and the phone are not, and you will hear it from me when that changes.

You will still find things we missed. When you do, you can tell us from the same chat you build in, and the answer comes back to you there.

**JR**

*△→*

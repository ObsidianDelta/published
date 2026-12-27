---
title: "The Teacher, part 2: two big ideas"
description: "How do you teach a machine without writing it any rules? Geoffrey Hinton's two best-known answers, with no maths."
date: 2026-11-06
updated: 2026-12-27
draft: false
unlisted: true
series: the-teacher
part: 2
series_total: 5
related:
  - url: https://nobelprize.org/prizes/physics/2024/popular-information/
    label: "The Nobel Prize's own plain explanation (2024)"
  - url: https://www.nature.com/articles/323533a0
    label: "The 1986 paper by Rumelhart, Hinton and Williams (Nature)"
---

Try to write down the rules for recognising a cat. Four legs? So does a table. Whiskers? Not if it's facing away.

You can't do it, and neither could the experts. But a small child can tell you it's a cat, because somebody pointed at a few. Geoffrey Hinton wanted machines to learn that way.

Two of the ideas he's best known for made it work.

## Idea one: learn from the mistake

Picture a machine as thousands of little dials, all set at random. You show it a cat. It says "toaster."

Now you go backwards through the machine. For each dial, you ask: did you help cause that mistake, and which way should you turn so it's a bit smaller next time? You turn them all a tiny amount. Then you show it another picture.

After enough pictures, the dials are in the right place. Nobody ever wrote a rule about whiskers.

This is called **backpropagation**. Hinton didn't invent it by himself. Others had worked out pieces of it before. In 1986 he, David Rumelhart and Ronald Williams showed that a machine could use it to learn things nobody had spelled out for it. Most of what we call AI today still learns this way.

## Idea two: learn what things usually look like

The second idea came a year earlier, in 1985, with Terrence Sejnowski.

They borrowed an equation from physics, one that describes how huge numbers of tiny particles behave together. They used it to build a machine that learns the patterns in what it's shown. And once it knows the patterns, it can make up a new example of its own.

They called it the **Boltzmann machine**, after the physicist whose equation it uses. The Nobel Prize's own explanation calls it "an early example of a generative model." That's the same family as the AI that writes and draws today.

It's also a big part of why somebody who worked on computers won a prize in physics.

## What we take from it

Look at the first idea again. The machine gets better because of its mistakes. The mistake is the most useful thing in the room, because it says exactly what to change.

We think that's true for people too. When Liam, the made-up eleven-year-old in our example, writes 1/2 + 1/3 = 2/5, that wrong answer tells you more than "he's bad at fractions" ever could. It's why [Meta DAX starts where somebody's stuck](/writing/meta-dax-straight/).

A child isn't a machine with dials, though. A person can tell you why they thought so, and it's worth asking.

This is the second piece in a short series. The next one is about his students.

---

*This is a tribute and our own commentary. The DAX Foundation is not affiliated with, endorsed by, or in partnership with Geoffrey Hinton or anyone else named here. Every quote is from its public source.*

*Rewritten on 27 December 2026, shorter and plainer. The first version is in the page's history.*

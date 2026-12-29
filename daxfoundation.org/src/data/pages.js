// Every page that can be up, in groups. Read by /site-index/ and by /assistant.json, so the list a
// person sees and the list an assistant gets are the same. What released.js holds back is left off.
import { isReleased } from '../../lib-functions/released.js';

export const groups = [
  {
    title: 'Start here',
    pages: [
      ['/', 'The front page', ''],
      ['/films/', 'Films', 'Short films, for people who would rather watch than read'],
      ['/gift/', 'What does love sound like?', 'The sound studio, and a note on where things stand'],
      ['/definitions/', 'Definitions', 'What we mean by each word, with every change dated'],
      ['/definitions/#cognitive-companion', 'The cognitive companion', 'Its place on the definitions page'],
      ['/partners/', 'Research with us', 'An open call to every place of learning, and Gesture Lab registration'],
      ['/partners/gesture-library/', 'The gesture library', 'Places of learning anywhere can sign up, in 17 languages'],
      ['/about/', 'About the Foundation', 'Who we are, and how this is built and paid for'],
      ['/what-this-is/', 'What this is', 'A short statement from the founder, in English and French'],
    ],
  },
  {
    title: 'The map, one question at a time',
    pages: [
      ['/explain/', 'What is the DAX Foundation?', 'The map, and the way into each walk'],
      ['/explain/metadax/', 'Meta DAX', 'A guided walk'],
      ['/explain/nova-dax/', 'Nova DAX', 'A guided walk'],
      ['/explain/skippy-dax/', 'Skippy DAX', 'A guided walk. It comes after Nova DAX, a piece at a time'],
      ['/explain/constraint-protocol/', 'The Constraint Protocol', 'A guided walk'],
    ],
  },
  {
    title: 'Meta DAX',
    pages: [
      ['/metadax/', 'Pick your chair', 'The way in for everyone'],
      ['/metadax/homeschool/', 'For homeschooling', ''],
      ['/metadax/teacher/', 'For teachers', ''],
      ['/metadax/tutor/', 'For tutors', ''],
      ['/metadax/trainer/', 'For trainers', ''],
      ['/metadax/guide/', 'How to use it', 'Make a first lesson, step by step'],
      ['/metadax/guide/faq/', 'Questions and answers', ''],
      ['/metadax/courses/', 'Courses', 'Made by people who wanted to teach something. Follow one, or make your own'],
      ['/metadax/samples/', 'Samples', 'Single lessons to open and try'],
      ['/metadax/showcase/', 'Six samples', 'Six people, six complete lessons'],
      ['/metadax/showcases/', 'The library', 'The larger pieces'],
      ['/metadax/research/', 'The research and its results', 'What worked, and what didn’t'],
      ['/metadax/epic/', 'Version 0.0.0.1', 'The long view, and every experiment with its verdict'],
    ],
  },
  {
    title: 'The Constraint Protocol',
    pages: [
      ['/constraint-protocol/', 'The Constraint Protocol, honestly', 'What it is, what one run showed, and what it does not prove'],
    ],
  },
  {
    title: 'Contact and policies',
    pages: [
      ['/contact/', 'Contact', ''],
      ['/press/', 'Press', ''],
      ['/privacy/', 'Privacy', ''],
      ['/security/', 'Security', ''],
    ],
  },
]
  .map((g) => ({ ...g, pages: g.pages.filter(([path]) => isReleased(path.split('#')[0])) }))
  .filter((g) => g.pages.length > 0);

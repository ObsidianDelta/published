// The films of the writing. One film for a post, made by "I found my second Sasquatch" (Delta Studio, a
// division of Obsidian Delta): every picture is drawn by code, the spoken words are sentences from the post
// itself, and the voice is Cora, a computer voice. Source and how to change one: tools/films/README.md.
//
// A post with an entry here shows its film under its title, and /films/ lists them all. The files are
// public/films/<slug>.mp4 with <slug>.jpg as the still; `tall: true` says <slug>-tall.mp4 and -tall.jpg exist
// too, for a phone held upright. Cloudflare Pages takes no file over 25 MiB, so each is kept under that.
// `seconds` is the running time; `order` is the order on /films/.
export const FILMS = {
  'everybody-texts-but-nobody-reads': { seconds: 148, order: 1, tall: true },
  'human-delta-value-the-next-iteration': { seconds: 153, order: 2, tall: true },
  'one-month-on': { seconds: 152, order: 3, tall: true },
  'thirty-to-one': { seconds: 144, order: 4, tall: true },
  'post-metadax-two-weeks': { seconds: 153, order: 5, tall: true },
  'have-fun-saving-the-world': { seconds: 151, order: 6, tall: true },
  'human-delta-value': { seconds: 151, order: 7, tall: true },
  'how-i-publish': { seconds: 154, order: 8, tall: true },
  'meta-dax': { seconds: 157, order: 9, tall: true },
  'the-constraint': { seconds: 145, order: 10, tall: true },
  'fuckarian': { seconds: 151, order: 11, tall: true },
  'snowflake-fuckari-in-action': { seconds: 156, order: 12, tall: true },
};

export const filmFor = (slug) => (FILMS[slug] ? { slug, ...FILMS[slug] } : null);
export const runtime = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

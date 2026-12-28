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
};

export const filmFor = (slug) => (FILMS[slug] ? { slug, ...FILMS[slug] } : null);
export const runtime = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

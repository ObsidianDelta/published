// The writing index for daxfoundation.org, in one place.
//
// /writing/ and each piece under it read this module, so they cannot disagree
// about what is published. The shape is views/jeyanandan/src/pages/_posts.js,
// cut down: unlisted is a frontmatter flag only (see below).
//
// The leading underscore keeps this file out of the router.
//
//   draft: true     the piece does not build at all. No page, no URL, nothing.
//   unlisted: true  the piece builds and its URL serves in full, but it is on
//                   no index: not /writing/, not the home page, not the feed,
//                   not the sitemap. Its page carries a noindex robots tag.
//
// 2026-11-04: `unlisted` added, the shape of views/jeyanandan/src/pages/
// _posts.js cut down to the frontmatter flag (no UNLISTED_SLUGS set). `posts`
// below stays the one list every index reads, so leaving an unlisted piece out
// of it keeps it off all of them at once; [slug].astro builds every non-draft
// piece and asks isUnlisted() for the noindex tag. A /writing/ link to an
// unlisted piece in another piece's `related` is dropped, like an unbuilt one.
//
// PUBLISHED AND UPDATED. `date` is first publication and never changes.
// `updated` (optional, YYYY-MM-DD) is set by hand in the same commit as any
// change to a piece's text; it is shown only when later than `date`. Sorting
// stays on `date`. The History link on every piece is its commit list in the
// public record, github.com/ObsidianDelta/published (2026-10-01).
//
// 2026-10-01: the first piece, human-delta-value.md, at Jason's request ("one
// of the first blog posts on daxfoundation.org... more technical").
//
// 2026-10-18: series support added. Posts may carry series, part,
// series_total (int), and related (list of URLs). SERIES names each series;
// seriesOf(key) returns its published posts in part order.

import { isReleased } from '../../lib-functions/released.js';

const modules = import.meta.glob('../posts/*.md', { eager: true });

const newestFirst = (a, b) => new Date(b.date) - new Date(a.date);

/** Unlisted: builds and serves, on no index, noindex for search engines. */
export const isUnlisted = (frontmatter = {}) => frontmatter.unlisted === true;

/** Every listed piece, newest first. A draft is not a piece; an unlisted one is not listed. */
export const posts = Object.entries(modules)
  .map(([file, mod]) => {
    const slug = file.split('/').pop().replace(/\.md$/, '');
    const fm = mod.frontmatter || {};
    return {
      ...fm,
      slug,
      series: fm.series ?? null,
      part: fm.part ?? null,
      series_total: fm.series_total ?? null,
      related: fm.related ?? [],
    };
  })
  // 2026-12-27: a piece still in preview (lib-functions/released.js) is on no index either
  .filter((p) => !p.draft && !isUnlisted(p) && isReleased(`/writing/${p.slug}/`))
  .sort(newestFirst);

export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

export const historyUrl = (slug) =>
  `https://github.com/ObsidianDelta/published/commits/main/daxfoundation.org/src/posts/${slug}.md`;

export const SERIES = {
  'for-parents': {
    title: 'For parents and tutors',
    blurb: 'Five short pieces for a parent at the kitchen table, each pointing at a page that already exists.',
  },
  'results': {
    title: 'What has run',
    blurb: 'What has actually been run, with every number labelled.',
  },
  'accountability': {
    title: 'Accountability: the Constraint Protocol',
    blurb: 'A record, not a wall: what a declared constraint is and what one run of it showed.',
  },
  'everybody-moves': {
    title: 'Everybody Moves',
    blurb: 'A tribute series. Arnold Schwarzenegger has spent years making one public case — that movement belongs to every body, at every age, for free — and we read it as the clearest statement of what our get-off-the-screen tools are for. Our commentary, not his word.',
  },
  'the-teacher': {
    title: 'The Teacher',
    blurb: 'A tribute series on Geoffrey Hinton. For fifty years he pursued an unfashionable idea — that a machine could learn the way a brain does — and handed the world the science our free-learning mission is built on, then spent his last working years warning us about it. Our commentary, not his word.',
  },
};

/** Published posts of a named series, sorted by part ascending. */
export const seriesOf = (key) =>
  posts.filter((p) => p.series === key).sort((a, b) => (a.part || 0) - (b.part || 0));

/* ----------------------------------------------------------------------------
   ATLAW — Blog Posts (Auto Accidents & Michigan No-Fault)

   Only firm-approved posts belong in `blogPosts`. Each post includes a
   45–60 word AEO direct-answer summary, structured H2/H3 blocks, optional
   FAQs (rendered with FAQPage JSON-LD), and verified internal links.
   Published posts are automatically prerendered and added to sitemap.xml
   via src/entry-server.tsx. Newest first.
---------------------------------------------------------------------------- */

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogInternalLink {
  label: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  /** ISO date, e.g. "2026-12-21" — used for BlogPosting schema + sorting. */
  date: string;
  /** Human display date, e.g. "December 21, 2026". */
  dateDisplay: string;
  readTime: string;
  author: string;
  excerpt: string;
  /** 45–60 word AEO direct-answer lead displayed at the top of the post. */
  directAnswer: string;
  image?: string;
  body: BlogBlock[];
  faqs?: BlogFaq[];
  relatedLinks: BlogInternalLink[];
}

export const blogPosts: BlogPost[] = [
  // Firm-approved posts will be added here upon topic & draft sign-off.
];

export const blogBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((p) => p.slug === slug);

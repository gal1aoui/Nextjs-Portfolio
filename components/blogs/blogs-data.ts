import type { Blog, BlogPost } from "./types";

import type { AppLanguage } from "@/i18n/settings";

import { blogPosts } from "./posts";

/** A post without its body, for listings and teasers. */
export type BlogSummary = Omit<Blog, "content" | "faq" | "highlights">;

function localize(post: BlogPost, language: AppLanguage): Blog {
  const { en, fr, ...definition } = post;

  return { ...definition, ...(language === "fr" ? fr : en) };
}

/** Newest first; posts published the same day keep their registry order. */
const orderedPosts = [...blogPosts].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export function getBlogs(language: AppLanguage): Blog[] {
  return orderedPosts.map((post) => localize(post, language));
}

export function getBlogSummaries(language: AppLanguage): BlogSummary[] {
  return getBlogs(language).map(
    ({ content: _content, faq: _faq, highlights: _highlights, ...summary }) =>
      summary,
  );
}

export function getBlogBySlug(
  language: AppLanguage,
  slug: string,
): Blog | undefined {
  return getBlogs(language).find((blog) => blog.slug === slug);
}

export function getBlogById(
  language: AppLanguage,
  id: string,
): Blog | undefined {
  return getBlogs(language).find((blog) => blog.id === id);
}

/** The slug of one post in every language, for hreflang alternates. */
export function getBlogSlugs(id: string): Record<AppLanguage, string> | null {
  const post = blogPosts.find((item) => item.id === id);

  return post ? { en: post.en.slug, fr: post.fr.slug } : null;
}

export function getBlogIds() {
  return orderedPosts.map((post) => post.id);
}

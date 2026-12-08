export interface BlogHighlight {
  text: string;
  color: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

/** Language-invariant post data. */
export interface BlogDefinition {
  /** Stable id, used for analytics and to pair the en/fr versions. */
  id: string;
  author: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  /** ISO date (YYYY-MM-DD) of the last meaningful edit. */
  updatedAt?: string;
}

/** Localized post content. */
export interface LocalizedBlogContent {
  /** URL segment for this language: /{lng}/blogs/{slug}. */
  slug: string;
  title: string;
  /** Short label shown as a chip, e.g. "Pricing guide". */
  part: string;
  subtitle: string;
  /** Meta description (140 to 160 characters). Falls back to the subtitle. */
  description?: string;
  /**
   * Markdown-lite body rendered by components/blogs/blog-content.tsx:
   * blocks separated by a blank line; "## " and "### " headings; "- " and
   * "1. " lists; "| a | b |" tables; "> " callouts; inline **bold** and
   * [label](url). A link starting with "/" is prefixed with the language.
   */
  content: string;
  readingTime?: string;
  highlights?: BlogHighlight[];
  /** Rendered after the article and emitted as FAQPage structured data. */
  faq?: BlogFaq[];
  /** Search phrases the post targets (meta keywords + internal reference). */
  keywords?: string[];
}

/** One post with both language versions, as stored in components/blogs/posts. */
export interface BlogPost extends BlogDefinition {
  en: LocalizedBlogContent;
  fr: LocalizedBlogContent;
}

export interface Blog extends BlogDefinition, LocalizedBlogContent {}

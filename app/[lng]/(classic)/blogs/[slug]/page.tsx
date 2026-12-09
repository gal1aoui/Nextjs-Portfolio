import { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import BlogContent, {
  getBlogHeadings,
  toPlainText,
} from "@/components/blogs/blog-content";
import {
  getBlogBySlug,
  getBlogSlugs,
  getBlogSummaries,
  getBlogs,
} from "@/components/blogs/blogs-data";
import BlogSpeechControls from "@/components/blogs/blog-speech-controls";
import BlogVideo from "@/components/blogs/blog-video";
import { ArrowLeftIcon } from "@/components/icons";
import JsonLd from "@/components/json-ld";
import { getAbsoluteLocalizedUrl, localizePath } from "@/i18n/routing";
import { getTranslator } from "@/i18n/server";
import { fallbackLng, isLanguage } from "@/i18n/settings";
import {
  absoluteAssetUrl,
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  videoObjectJsonLd,
} from "@/lib/seo/structured-data";

export const dynamicParams = false;

// Each language has its own slugs; the parent [lng] segment supplies lng.
export function generateStaticParams({ params }: { params: { lng: string } }) {
  const lng = isLanguage(params.lng) ? params.lng : fallbackLng;

  return getBlogs(lng).map((blog) => ({ slug: blog.slug }));
}

type BlogDetailPageProps = {
  params: Promise<{
    lng: string;
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { lng, slug } = await params;

  if (!isLanguage(lng)) {
    return {};
  }

  const blog = getBlogBySlug(lng, slug);

  if (!blog) {
    return {};
  }

  const slugs = getBlogSlugs(blog.id);
  const description = blog.description ?? blog.subtitle;

  return {
    title: blog.title,
    description,
    keywords: blog.keywords,
    alternates: {
      canonical: getAbsoluteLocalizedUrl(lng, `/blogs/${blog.slug}`),
      languages: slugs
        ? {
            en: getAbsoluteLocalizedUrl("en", `/blogs/${slugs.en}`),
            fr: getAbsoluteLocalizedUrl("fr", `/blogs/${slugs.fr}`),
            "x-default": getAbsoluteLocalizedUrl("en", `/blogs/${slugs.en}`),
          }
        : undefined,
    },
    openGraph: {
      type: "article",
      title: blog.title,
      description,
      publishedTime: blog.publishedAt,
      modifiedTime: blog.updatedAt ?? blog.publishedAt,
      authors: [blog.author],
      ...(blog.video
        ? {
            videos: [
              {
                url: absoluteAssetUrl(blog.video.src),
                type: "video/mp4",
                width: blog.video.width,
                height: blog.video.height,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { lng, slug } = await params;

  if (!isLanguage(lng)) {
    notFound();
  }

  const { t } = await getTranslator(lng, "blogs");
  const blog = getBlogBySlug(lng, slug);

  if (!blog) {
    notFound();
  }

  const localizedBlogsPath = localizePath(lng, "/blogs");
  const dateLocale = lng === "fr" ? "fr-FR" : "en-US";
  const headings = getBlogHeadings(blog.content);
  const related = getBlogSummaries(lng)
    .filter((item) => item.id !== blog.id)
    .slice(0, 3);
  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(dateLocale, {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });

  const structuredData: object[] = [
    blogPostingJsonLd(lng, blog),
    breadcrumbJsonLd(lng, [
      [t("blogs:home"), "/"],
      [t("blogs:breadcrumb"), "/blogs"],
      [blog.title, `/blogs/${blog.slug}`],
    ]),
  ];

  const videoData = videoObjectJsonLd(lng, blog);

  if (videoData) {
    structuredData.push(videoData);
  }

  if (blog.faq?.length) {
    structuredData.push(faqJsonLd(blog.faq));
  }

  return (
    <section className="py-8 md:py-12">
      <JsonLd data={structuredData} />
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="flex items-center justify-between mb-6 gap-4">
          <nav
            aria-label={t("blogs:breadcrumbLabel")}
            className="flex min-w-0 items-center gap-1 text-sm"
          >
            <NextLink
              className="text-default-500 hover:text-primary transition-colors"
              href={localizedBlogsPath}
            >
              {t("blogs:breadcrumb")}
            </NextLink>
            <span className="text-default-400 mx-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  d="M9 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="min-w-0 truncate text-foreground font-medium max-w-[250px] sm:max-w-none">
              {blog.title}
            </span>
          </nav>

          <BlogSpeechControls content={toPlainText(blog.content)} />
        </div>

        <article>
          <header className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {blog.part}
              </span>
              {blog.readingTime ? (
                <span className="inline-flex items-center rounded-full bg-default-100 px-3 py-1 text-xs font-medium text-default-600">
                  {blog.readingTime}
                </span>
              ) : null}
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
              {blog.title}
            </h1>

            <p className="text-xl text-default-500 mb-6">{blog.subtitle}</p>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
                {blog.author
                  .split(" ")
                  .map((name) => name[0])
                  .join("")}
              </div>
              <div>
                <p className="font-medium">{blog.author}</p>
                <p className="text-sm text-default-400">
                  <time dateTime={blog.publishedAt}>
                    {formatDate(blog.publishedAt)}
                  </time>
                  {blog.updatedAt && blog.updatedAt !== blog.publishedAt ? (
                    <>
                      {" · "}
                      {t("blogs:updated")}{" "}
                      <time dateTime={blog.updatedAt}>
                        {formatDate(blog.updatedAt)}
                      </time>
                    </>
                  ) : null}
                </p>
              </div>
            </div>
          </header>

          {blog.video ? (
            <BlogVideo
              lng={lng}
              note={
                blog.video.language === lng
                  ? undefined
                  : t("blogs:video.subtitled")
              }
              title={blog.videoTitle ?? blog.title}
              video={blog.video}
            />
          ) : null}

          {headings.length >= 4 ? (
            <nav
              aria-label={t("blogs:toc")}
              className="mb-8 rounded-2xl border border-default-200/70 bg-default-50/60 p-5"
            >
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                {t("blogs:toc")}
              </p>
              <ol className="list-decimal space-y-1.5 pl-5 text-sm text-default-600">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a
                      className="hover:text-primary transition-colors"
                      href={`#${heading.id}`}
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="my-8 h-px bg-divider" />

          <BlogContent content={blog.content} lng={lng} />

          {blog.faq?.length ? (
            <section aria-labelledby="faq" className="mt-12">
              <h2
                className="mb-4 scroll-mt-24 text-2xl font-bold text-foreground sm:text-3xl"
                id="faq"
              >
                {t("blogs:faqTitle")}
              </h2>
              <div className="divide-y divide-default-200 rounded-2xl border border-default-200">
                {blog.faq.map((entry) => (
                  <details key={entry.question} className="group p-5">
                    <summary className="cursor-pointer list-none font-semibold text-foreground marker:hidden">
                      <span className="flex items-start justify-between gap-4">
                        {entry.question}
                        <span
                          aria-hidden
                          className="text-primary transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-default-600">
                      {entry.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <aside className="mt-12 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 p-6 sm:p-8">
            <p className="text-xl font-bold text-foreground">
              {t("blogs:cta.title")}
            </p>
            <p className="mt-2 text-default-600">
              {t("blogs:cta.description")}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <NextLink
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                href={localizePath(lng, "/estimator")}
              >
                {t("blogs:cta.estimate")}
              </NextLink>
              <NextLink
                className="inline-flex items-center gap-2 rounded-full border border-default-300 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                href={localizePath(lng, "/services")}
              >
                {t("blogs:cta.services")}
              </NextLink>
            </div>
          </aside>

          {related.length ? (
            <section className="mt-12">
              <h2 className="mb-4 text-lg font-semibold uppercase tracking-wider text-default-500">
                {t("blogs:related")}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <li key={item.id}>
                    <NextLink
                      className="flex h-full flex-col gap-2 rounded-2xl border border-default-200 p-4 transition-colors hover:border-primary"
                      href={localizePath(lng, `/blogs/${item.slug}`)}
                    >
                      <span className="text-xs font-medium text-primary">
                        {item.part}
                      </span>
                      <span className="font-semibold leading-snug text-foreground">
                        {item.title}
                      </span>
                    </NextLink>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="my-8 h-px bg-divider" />

          <div className="flex justify-center">
            <NextLink
              className="inline-flex items-center gap-2 rounded-full border border-default-200 px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              href={localizedBlogsPath}
            >
              <ArrowLeftIcon size={16} />
              {t("blogs:backToAllPosts")}
            </NextLink>
          </div>
        </article>
      </div>
    </section>
  );
}

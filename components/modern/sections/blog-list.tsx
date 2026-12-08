"use client";

import NextLink from "next/link";
import { useRef } from "react";
import { Chip } from "@heroui/chip";

import type { BlogSummary } from "@/components/blogs/blogs-data";
import { useTranslation } from "@/i18n/client";
import { localizePath } from "@/i18n/routing";
import type { AppLanguage } from "@/i18n/settings";
import { trackModernBlogTeaserClick } from "@/lib/analytics";

import { ANY_MOTION_MEDIA, gsap, useGSAP } from "../gsap/gsap-config";

/**
 * Every post, newest first: the latest as a featured card, the others as an
 * editorial list that links to the full articles.
 */
export default function BlogList({
  lng,
  blogs,
}: {
  lng: AppLanguage;
  blogs: BlogSummary[];
}) {
  const { t: tModern } = useTranslation("modern");
  const sectionRef = useRef<HTMLElement>(null);
  const [latest, ...others] = blogs;
  const dateLocale = lng === "fr" ? "fr-FR" : "en-US";

  const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString(dateLocale, {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(ANY_MOTION_MEDIA, () => {
        const section = sectionRef.current;
        const featured = section?.querySelector<HTMLElement>(
          "[data-blog-featured]",
        );

        if (featured) {
          gsap.from(featured, {
            clipPath: "inset(8% 4% 8% 4% round 24px)",
            y: 40,
            opacity: 0.4,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: featured, start: "top 80%", once: true },
          });
        }

        section
          ?.querySelectorAll<HTMLElement>("[data-blog-row]")
          .forEach((row) => {
            gsap.from(row, {
              y: 24,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 90%", once: true },
            });
          });
      });
    },
    { scope: sectionRef, dependencies: [blogs.length] },
  );

  if (!latest) return null;

  const postHref = (blog: BlogSummary) =>
    localizePath(lng, `/blogs/${blog.slug}`);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="modern-blog-title"
      className="px-6 py-24 sm:px-10 sm:py-32"
      id="blog"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className="mb-3 text-sm font-medium uppercase tracking-[0.35em] text-default-500"
              id="modern-blog-title"
            >
              {tModern("blog.heading")}
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-5xl">
              {tModern("blog.subheading")}
            </h2>
          </div>
          <NextLink
            className="inline-flex items-center gap-2 text-sm font-medium text-default-500 transition-colors hover:text-foreground"
            data-cursor="hover"
            href={localizePath(lng, "/blogs")}
          >
            {tModern("blog.allPosts")}
            <span aria-hidden>→</span>
          </NextLink>
        </div>

        <article
          data-blog-featured
          className="rounded-3xl border border-default-200/60 bg-default-50/40 p-8 sm:p-12"
        >
          <div className="mb-4 flex flex-wrap gap-2">
            <Chip color="primary" size="sm" variant="solid">
              {tModern("blog.latest")}
            </Chip>
            <Chip color="primary" size="sm" variant="flat">
              {latest.part}
            </Chip>
            {latest.readingTime ? (
              <Chip size="sm" variant="flat">
                {latest.readingTime}
              </Chip>
            ) : null}
          </div>

          <h3 className="font-display text-2xl font-bold sm:text-4xl">
            {latest.title}
          </h3>
          <p className="mt-3 max-w-2xl text-default-500">{latest.subtitle}</p>

          <NextLink
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-default-300 px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            data-cursor="hover"
            href={postHref(latest)}
            onClick={() => trackModernBlogTeaserClick(latest.id)}
          >
            {tModern("blog.readPost")}
            <span aria-hidden>→</span>
          </NextLink>
        </article>

        {others.length ? (
          <ol className="mt-10 divide-y divide-default-200/60 border-y border-default-200/60">
            {others.map((blog, index) => (
              <li key={blog.id} data-blog-row>
                <NextLink
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-4 py-6 sm:gap-8 sm:py-8"
                  data-cursor="hover"
                  href={postHref(blog)}
                  onClick={() => trackModernBlogTeaserClick(blog.id)}
                >
                  <span className="pt-1 font-display text-sm tabular-nums text-default-400">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-xl font-bold leading-snug transition-colors group-hover:text-primary sm:text-2xl">
                      {blog.title}
                    </span>
                    <span className="mt-2 line-clamp-2 block text-sm text-default-500">
                      {blog.subtitle}
                    </span>
                    <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-[0.2em] text-default-400">
                      <span>{blog.part}</span>
                      {blog.readingTime ? (
                        <>
                          <span aria-hidden>·</span>
                          <span>{blog.readingTime}</span>
                        </>
                      ) : null}
                      <span aria-hidden>·</span>
                      <time dateTime={blog.publishedAt}>
                        {formatDate(blog.publishedAt)}
                      </time>
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="pt-1 text-2xl text-default-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none"
                  >
                    →
                  </span>
                </NextLink>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}

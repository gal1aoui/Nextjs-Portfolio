import { MetadataRoute } from "next";

import { getBlogSlugs, getBlogSummaries } from "@/components/blogs/blogs-data";
import { getAbsoluteLocalizedUrl } from "@/i18n/routing";
import { absoluteAssetUrl } from "@/lib/seo/structured-data";
import { languages, type AppLanguage } from "@/i18n/settings";

type Alternates = Record<AppLanguage, string>;

function sitemapEntry(
  lng: AppLanguage,
  paths: Alternates,
  priority: number,
  lastModified?: string,
): MetadataRoute.Sitemap[number] {
  return {
    url: getAbsoluteLocalizedUrl(lng, paths[lng]),
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: {
        en: getAbsoluteLocalizedUrl("en", paths.en),
        fr: getAbsoluteLocalizedUrl("fr", paths.fr),
        "x-default": getAbsoluteLocalizedUrl("en", paths.en),
      },
    },
  };
}

const samePath = (path: string): Alternates => ({ en: path, fr: path });

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<[path: string, priority: number]> = [
    ["/", 1],
    ["/services", 0.9],
    ["/pricing", 0.9],
    ["/estimator", 0.9],
    ["/projects", 0.8],
    ["/blogs", 0.7],
    ["/experience", 0.5],
    ["/skills", 0.5],
    ["/modern", 0.4],
  ];

  const pages = routes.flatMap(([path, priority]) =>
    languages.map((lng) => sitemapEntry(lng, samePath(path), priority)),
  );

  // Posts have their own slug per language; hreflang pairs them up.
  const posts = languages.flatMap((lng) =>
    getBlogSummaries(lng).flatMap((post) => {
      const slugs = getBlogSlugs(post.id);

      if (!slugs) return [];

      const entry = sitemapEntry(
        lng,
        { en: `/blogs/${slugs.en}`, fr: `/blogs/${slugs.fr}` },
        0.7,
        post.updatedAt ?? post.publishedAt,
      );
      const { video } = post;

      if (!video) return [entry];

      return [
        {
          ...entry,
          videos: [
            {
              title: post.videoTitle ?? post.title,
              description:
                post.videoDescription ?? post.description ?? post.subtitle,
              thumbnail_loc: absoluteAssetUrl(video.poster),
              content_loc: absoluteAssetUrl(video.src),
              duration: Math.round(video.durationSeconds),
              publication_date: video.uploadDate,
            },
          ],
        },
      ];
    }),
  );

  return [...pages, ...posts];
}

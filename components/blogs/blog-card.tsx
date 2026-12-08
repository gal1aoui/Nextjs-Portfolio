"use client";

import type { BlogSummary } from "./blogs-data";

import { motion } from "framer-motion";
import { Card, CardBody, CardFooter } from "@heroui/card";
import { Chip } from "@heroui/chip";
import Link from "next/link";
import { useParams } from "next/navigation";

import { localizePath } from "@/i18n/routing";
import { fallbackLng, isLanguage } from "@/i18n/settings";
import { trackBlogArticleOpened } from "@/lib/analytics";

interface BlogCardProps {
  blog: BlogSummary;
  index: number;
}

export default function BlogCard({ blog, index }: BlogCardProps) {
  const params = useParams<{ lng?: string }>();
  const lng =
    typeof params?.lng === "string" && isLanguage(params.lng)
      ? params.lng
      : fallbackLng;
  const dateLocale = lng === "fr" ? "fr-FR" : "en-US";

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link
        href={localizePath(lng, `/blogs/${blog.slug}`)}
        onClick={() => trackBlogArticleOpened(blog.id, blog.title)}
      >
        <Card
          isPressable
          className="group border border-default-200/50 bg-background/60 backdrop-blur-sm hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full"
        >
          <CardBody className="p-6 gap-4">
            <div className="flex items-center gap-2">
              <Chip color="primary" size="sm" variant="flat">
                {blog.part}
              </Chip>
              {blog.readingTime && (
                <Chip className="bg-default-100" size="sm" variant="flat">
                  {blog.readingTime}
                </Chip>
              )}
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                {blog.title}
              </h2>
              <p className="text-default-500 text-sm line-clamp-2">
                {blog.subtitle}
              </p>
            </div>

            {blog.description && blog.description !== blog.subtitle ? (
              <p className="text-default-400 text-sm line-clamp-3">
                {blog.description}
              </p>
            ) : null}
          </CardBody>

          <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-bold">
                {blog.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <span className="text-sm text-default-600">{blog.author}</span>
            </div>
            {blog.publishedAt && (
              <span className="text-xs text-default-400">
                {new Date(blog.publishedAt).toLocaleDateString(dateLocale, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </span>
            )}
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}

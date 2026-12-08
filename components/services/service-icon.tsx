import type { ReactNode } from "react";

import type { ServiceId } from "@/config/pricing";

/** One outline icon per service line (24px grid, currentColor stroke). */
const paths: Record<ServiceId, ReactNode> = {
  web: (
    <>
      <rect height="16" rx="2" width="20" x="2" y="4" />
      <path d="M2 8h20M6 4v4M10 4v4" />
    </>
  ),
  mobile: (
    <>
      <rect height="20" rx="2" width="14" x="5" y="2" />
      <path d="M12 18h.01" />
    </>
  ),
  desktop: (
    <>
      <rect height="14" rx="2" width="20" x="2" y="3" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  ai: (
    <>
      <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
      <path d="M20 3v4M22 5h-4" />
    </>
  ),
  devops: (
    <>
      <rect height="8" rx="2" width="20" x="2" y="2" />
      <rect height="8" rx="2" width="20" x="2" y="14" />
      <path d="M6 6h.01M6 18h.01" />
    </>
  ),
  seo: (
    <>
      <path d="m22 7-8.5 8.5-5-5L2 17" />
      <path d="M16 7h6v6" />
    </>
  ),
  video: (
    <>
      <path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5" />
      <rect height="12" rx="2" width="14" x="2" y="6" />
    </>
  ),
  design: (
    <>
      <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
      <circle cx="13.5" cy="6.5" fill="currentColor" r=".5" />
      <circle cx="17.5" cy="10.5" fill="currentColor" r=".5" />
      <circle cx="6.5" cy="12.5" fill="currentColor" r=".5" />
      <circle cx="8.5" cy="7.5" fill="currentColor" r=".5" />
    </>
  ),
  maintenance: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" />
  ),
};

export default function ServiceIcon({
  id,
  className = "h-6 w-6",
}: {
  id: ServiceId;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      viewBox="0 0 24 24"
    >
      {paths[id]}
    </svg>
  );
}

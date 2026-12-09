import type { BlogVideo as BlogVideoData } from "./types";

import type { AppLanguage } from "@/i18n/settings";

/**
 * The post's film, above the article. Server component: a plain <video>
 * with preload="none", so nothing past the poster downloads until play.
 */

const TRACK_LABELS: Record<AppLanguage, string> = {
  en: "English",
  fr: "Français",
};

export function formatVideoDuration(seconds: number) {
  const total = Math.round(seconds);

  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export default function BlogVideo({
  video,
  title,
  lng,
  note,
}: {
  video: BlogVideoData;
  title: string;
  lng: AppLanguage;
  /** Shown when the narration is not in the page's language. */
  note?: string;
}) {
  // Subtitles start on only when the narration is in another language.
  const defaultTrack = video.language === lng ? null : lng;
  const tracks = Object.entries(video.captions) as [AppLanguage, string][];

  return (
    <figure className="my-8">
      <video
        controls
        playsInline
        aria-label={title}
        className="aspect-video h-auto w-full rounded-2xl border border-default-200 bg-default-100"
        height={video.height}
        poster={video.poster}
        preload="none"
        width={video.width}
      >
        <source src={video.src} type="video/mp4" />
        {tracks.map(([language, src]) => (
          <track
            key={language}
            default={language === defaultTrack}
            kind={language === video.language ? "captions" : "subtitles"}
            label={TRACK_LABELS[language]}
            src={src}
            srcLang={language}
          />
        ))}
      </video>
      <figcaption className="mt-3 text-sm text-default-500">
        {title} · {formatVideoDuration(video.durationSeconds)}
        {note ? ` · ${note}` : null}
      </figcaption>
    </figure>
  );
}

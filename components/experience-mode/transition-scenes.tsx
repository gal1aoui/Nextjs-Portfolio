"use client";

import { useEffect, useState } from "react";

/**
 * The two faces of the experience switch: an analog clock whose hands wind
 * back for "classic", and a decoding digital clock with an AI-terminal look
 * for "modern". Rendered only after a click, so reading the time is safe.
 */

const pad = (value: number) => String(value).padStart(2, "0");

const formatTime = (date: Date) =>
  `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

const randomDigits = () =>
  Array.from({ length: 3 }, () => pad(Math.floor(Math.random() * 60))).join(
    ":",
  );

interface SceneProps {
  label: string;
  description: string;
  reducedMotion: boolean;
}

export function ClassicScene({
  label,
  description,
  reducedMotion,
}: SceneProps) {
  // Hands start at the real time, then wind back an hour: a step back to the
  // classic way of browsing.
  const [angles] = useState(() => {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    return { hour: hours * 30, minute: minutes * 6, second: seconds * 6 };
  });
  const [wound, setWound] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const frame = requestAnimationFrame(() => setWound(true));

    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  const hand = (angle: number, windBy: number) => ({
    transform: `rotate(${wound ? angle - windBy : angle}deg)`,
    transformOrigin: "100px 100px",
    transition: "transform 1.5s cubic-bezier(0.65, 0, 0.35, 1)",
  });

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#f3ecdf] text-stone-800 dark:bg-[#15110b] dark:text-amber-100">
      <div
        aria-hidden
        className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_35%,rgba(60,40,10,0.22)_100%)]"
      />

      <svg
        aria-hidden
        className="relative h-56 w-56 drop-shadow-xl sm:h-72 sm:w-72"
        viewBox="0 0 200 200"
      >
        <circle
          className="fill-[#fbf7ef] dark:fill-[#1f1911]"
          cx="100"
          cy="100"
          r="96"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle
          cx="100"
          cy="100"
          fill="none"
          opacity="0.45"
          r="88"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        {Array.from({ length: 60 }, (_, index) => {
          const isHour = index % 5 === 0;

          return (
            <line
              key={index}
              opacity={isHour ? 0.9 : 0.45}
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={isHour ? 2.4 : 0.9}
              transform={`rotate(${index * 6} 100 100)`}
              x1="100"
              x2="100"
              y1={isHour ? 14 : 16}
              y2="22"
            />
          );
        })}
        {[
          ["XII", 100, 42],
          ["III", 160, 104],
          ["VI", 100, 166],
          ["IX", 40, 104],
        ].map(([numeral, x, y]) => (
          <text
            key={numeral}
            className="font-serif"
            fill="currentColor"
            fontSize="14"
            letterSpacing="1"
            textAnchor="middle"
            x={x}
            y={y}
          >
            {numeral}
          </text>
        ))}

        <g style={hand(angles.hour, 30)}>
          <line
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="5"
            x1="100"
            x2="100"
            y1="104"
            y2="58"
          />
        </g>
        <g style={hand(angles.minute, 360)}>
          <line
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="3"
            x1="100"
            x2="100"
            y1="106"
            y2="34"
          />
        </g>
        <g style={hand(angles.second, 720)}>
          <line
            className="stroke-amber-700 dark:stroke-amber-400"
            strokeLinecap="round"
            strokeWidth="1.2"
            x1="100"
            x2="100"
            y1="116"
            y2="28"
          />
        </g>
        <circle cx="100" cy="100" fill="currentColor" r="5" />
        <circle
          className="fill-amber-700 dark:fill-amber-400"
          cx="100"
          cy="100"
          r="2"
        />
      </svg>

      <p className="relative mt-8 font-serif text-2xl uppercase tracking-[0.3em] sm:text-3xl">
        {label}
      </p>
      <p className="relative mt-2 font-serif text-base italic text-stone-600 dark:text-amber-100/60">
        {description}
      </p>
    </div>
  );
}

export function ModernScene({ label, description, reducedMotion }: SceneProps) {
  const [time, setTime] = useState(() => formatTime(new Date()));
  const [decoding, setDecoding] = useState(!reducedMotion);

  // Digits scramble like a model decoding, then lock onto the real time.
  useEffect(() => {
    if (!decoding) return;
    const startedAt = performance.now();
    const scramble = window.setInterval(() => {
      if (performance.now() - startedAt > 700) {
        window.clearInterval(scramble);
        setTime(formatTime(new Date()));
        setDecoding(false);

        return;
      }
      setTime(randomDigits());
    }, 45);

    return () => window.clearInterval(scramble);
  }, [decoding]);

  useEffect(() => {
    if (decoding) return;
    const tick = window.setInterval(
      () => setTime(formatTime(new Date())),
      1000,
    );

    return () => window.clearInterval(tick);
  }, [decoding]);

  const [hours, minutes, seconds] = time.split(":");

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#05060a] text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(139,92,246,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.12)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_72%)]"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-600/30 via-fuchsia-500/10 to-cyan-400/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(0deg,#ffffff_0px,#ffffff_1px,transparent_1px,transparent_3px)]"
      />

      <p className="relative mb-6 flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.35em] text-cyan-200">
        <span aria-hidden>✦</span>
        {label}
      </p>

      <p
        aria-hidden
        className="relative font-mono text-[clamp(3rem,13vw,8rem)] font-semibold tabular-nums leading-none tracking-tight"
      >
        <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent [filter:drop-shadow(0_0_22px_rgba(139,92,246,0.55))]">
          {hours}
          <span
            className={
              decoding ? undefined : "animate-pulse motion-reduce:animate-none"
            }
          >
            :
          </span>
          {minutes}
          <span
            className={
              decoding ? undefined : "animate-pulse motion-reduce:animate-none"
            }
          >
            :
          </span>
          {seconds}
        </span>
      </p>

      <p className="relative mt-5 font-mono text-xs uppercase tracking-[0.3em] text-white/55">
        {description}
        <span
          aria-hidden
          className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-cyan-300/80 motion-reduce:animate-none"
        />
      </p>

      <div className="relative mt-10 h-px w-56 overflow-hidden bg-white/10">
        <div
          className={`h-full w-full origin-left bg-gradient-to-r from-violet-400 to-cyan-300 ${
            reducedMotion
              ? ""
              : "animate-[mode-progress_1.4s_ease-out_forwards]"
          }`}
        />
      </div>
    </div>
  );
}

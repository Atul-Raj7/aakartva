"use client";

import { useEffect, useRef } from "react";

const HERO_VIDEOS = [
  "https://res.cloudinary.com/dqwkkgggj/video/upload/f_auto,q_auto,ac_none,w_1920,c_limit/v1796393814/sky-night-rotation.webm",
  "https://res.cloudinary.com/dqwkkgggj/video/upload/f_auto,q_auto,ac_none,w_1920,c_limit/v1796393814/stockvideo-05775k.webm",
  "https://res.cloudinary.com/dqwkkgggj/video/upload/f_auto,q_auto,ac_none,w_1920,c_limit/v1796393814/try-2.webm",
];

const STORAGE_KEY = "aakartva-hero-video-index";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let nextIndex = 0;
    try {
      const lastRaw = window.localStorage.getItem(STORAGE_KEY);
      const lastIndex = lastRaw !== null ? Number.parseInt(lastRaw, 10) : -1;
      nextIndex =
        Number.isInteger(lastIndex) && lastIndex >= 0
          ? (lastIndex + 1) % HERO_VIDEOS.length
          : 0;
      window.localStorage.setItem(STORAGE_KEY, String(nextIndex));
    } catch {
      nextIndex = Math.floor(Math.random() * HERO_VIDEOS.length);
    }

    video.src = HERO_VIDEOS[nextIndex];
    video.play().catch(() => {
      // Autoplay may be blocked by browser power-saving settings
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full min-h-full min-w-full object-cover object-center opacity-55"
      />
      {/* Subtle scrim & bottom fade into #121212 surface */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface/55 via-surface/35 to-surface" />
    </div>
  );
}

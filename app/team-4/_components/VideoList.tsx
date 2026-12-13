"use client";
// סרטונים מערוץ היוטיוב של העמותה.
// בהתחלה מוצגת רק תמונה מקדימה. הנגן של יוטיוב נטען רק אחרי לחיצה, כדי שהעמוד יישאר מהיר.

import { useState } from "react";

export type Video = { id: string; title: string };

export default function VideoList({ videos }: { videos: Video[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
      {videos.map((v) => (
        <li key={v.id}>
          <VideoCard video={v} />
        </li>
      ))}
    </ul>
  );
}

function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="m-0">
      <div className="relative aspect-video overflow-hidden rounded-[18px] bg-[var(--night)]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`הפעלת הסרטון: ${video.title}`}
            className="group absolute inset-0 size-full"
          >
            {/* תמונה מקדימה מיוטיוב (קובץ חיצוני, לכן img רגיל ולא next/image) */}
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="size-full object-cover opacity-85 transition group-hover:opacity-100"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-full bg-[var(--pink)] text-[var(--paper)] shadow-lg transition group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="size-7 translate-x-[2px]" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-lg font-semibold leading-snug text-[var(--night)]">{video.title}</figcaption>
    </figure>
  );
}

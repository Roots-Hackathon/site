"use client";
// רשת התמונות + תצוגה מוגדלת בלחיצה.
// התצוגה המוגדלת היא <dialog> של הדפדפן: Esc סוגר, והפוקוס נשאר בתוכה (נגישות).
// מקלדת: חץ שמאלה = הבאה, חץ ימינה = הקודמת (כי האתר מימין לשמאל).

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "./photos";

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const open = (i: number, el: HTMLButtonElement) => {
    lastTrigger.current = el;
    setCurrent(i);
    dialogRef.current?.showModal();
  };

  const close = useCallback(() => dialogRef.current?.close(), []);

  const step = useCallback(
    (dir: 1 | -1) => setCurrent((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  );

  // כשהחלון נסגר (גם ב-Esc) מחזירים את הפוקוס לתמונה שנלחצה
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      setCurrent(null);
      lastTrigger.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(1);
    if (e.key === "ArrowRight") step(-1);
  };

  const photo = current === null ? null : photos[current];

  return (
    <>
      {/* מוזאיקה: תמונות בגדלים שונים (גדולה, רחבה, גבוהה ורגילה) לפי דפוס שחוזר.
          תמונה לאורך תמיד גבוהה. grid-flow-dense ממלא חורים, כך שאין רווחים ריקים.
          התמונה המלאה, בלי חיתוך, נפתחת בלחיצה. */}
      <ul
        className="grid grid-flow-dense grid-cols-2 gap-3 [grid-auto-rows:150px] md:grid-cols-3 md:gap-4 md:[grid-auto-rows:190px] lg:grid-cols-4 lg:[grid-auto-rows:220px]"
        role="list"
      >
        {photos.map((p, i) => (
          <li key={p.src} className={tileClass(p, i)}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block size-full overflow-hidden rounded-[18px] bg-[var(--stone)] cursor-zoom-in"
              aria-label={`הגדלת התמונה: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onKeyDown={onKey}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label="תצוגה מוגדלת של תמונה"
        className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-[var(--night)]/90"
      >
        {photo && (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-4 md:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            <figure className="flex max-h-full min-h-0 flex-col items-center gap-3">
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="100vw"
                className="max-h-[calc(100dvh-9rem)] w-auto min-h-0 rounded-[14px] object-contain"
              />
              <figcaption className="text-center text-base text-[var(--paper)]">
                {photo.alt}
                <span className="flex justify-center gap-4 text-sm opacity-75">
                  <span>
                    {current! + 1} מתוך {photos.length}
                  </span>
                  {photo.credit && (
                    <span>
                      צילום: <span dir="ltr">{photo.credit}</span>
                    </span>
                  )}
                </span>
              </figcaption>
            </figure>

            <div className="flex items-center gap-3">
              <LightboxButton label="התמונה הקודמת" onClick={() => step(-1)}>
                {/* חץ ימינה = אחורה באתר מימין לשמאל */}
                <path d="M9 6l6 6-6 6" />
              </LightboxButton>
              <LightboxButton label="סגירה" onClick={close} autoFocus>
                <path d="M6 6l12 12M18 6L6 18" />
              </LightboxButton>
              <LightboxButton label="התמונה הבאה" onClick={() => step(1)}>
                <path d="M15 6l-6 6 6 6" />
              </LightboxButton>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

// הגודל של כל משבצת במוזאיקה: דפוס של 8 שחוזר על עצמו
const PATTERN = [
  "col-span-2 row-span-2", // גדולה
  "",
  "",
  "row-span-2", // גבוהה
  "col-span-2", // רחבה
  "",
  "row-span-2",
  "",
];
function tileClass(p: Photo, i: number) {
  if (p.height > p.width) return "row-span-2"; // תמונה לאורך: תמיד גבוהה
  return PATTERN[i % PATTERN.length];
}

function LightboxButton({
  label,
  onClick,
  autoFocus,
  children,
}: {
  label: string;
  onClick: () => void;
  autoFocus?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      autoFocus={autoFocus}
      className="grid size-12 place-items-center rounded-full bg-[var(--paper)] text-[var(--night)] transition hover:bg-[var(--mint)]"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}

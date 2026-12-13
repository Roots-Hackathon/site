"use client";
// שתי שורות תמונות שנעות בלי סוף (העליונה שמאלה, התחתונה ימינה) + תצוגה מוגדלת בלחיצה.
// התנועה נעצרת כשהעכבר או הפוקוס על שורה, בכפתור "עצירת התנועה", ולגמרי למי שביקש פחות תנועה במכשיר.
// התצוגה המוגדלת היא <dialog> של הדפדפן: Esc סוגר, והפוקוס נשאר בתוכה (נגישות).
// מקלדת: חץ שמאלה = הבאה, חץ ימינה = הקודמת (כי האתר מימין לשמאל).

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "./photos";

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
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
  const half = Math.ceil(photos.length / 2);

  return (
    <>
      {/* שתי שורות ברוחב מלא. כל התמונות באותו יחס (3:2); התמונה המלאה, בלי חיתוך, נפתחת בלחיצה. */}
      <div className={`grid gap-3 md:gap-4 ${paused ? "g-paused" : ""}`}>
        <MarqueeRow items={photos.slice(0, half)} offset={0} onOpen={open} />
        <MarqueeRow items={photos.slice(half)} offset={half} reverse onOpen={open} />
      </div>
      <div className="mx-auto w-full max-w-[1360px] px-5 pt-4 md:px-10">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="g-pause inline-flex items-center gap-2 rounded-full border border-[var(--forest)]/30 px-4 py-2 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--stone)]"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
          {paused ? "הפעלת התנועה" : "עצירת התנועה"}
        </button>
      </div>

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

// שורה אחת: התמונות פעמיים ברצף, והפס זז בדיוק חצי מאורכו - כך הלולאה חלקה.
// העותק השני מוסתר מקוראי מסך וממקלדת, כדי שכל תמונה תיקרא פעם אחת.
function MarqueeRow({
  items,
  offset,
  reverse,
  onOpen,
}: {
  items: Photo[];
  offset: number;
  reverse?: boolean;
  onOpen: (i: number, el: HTMLButtonElement) => void;
}) {
  return (
    <div className="g-row overflow-hidden" dir="ltr">
      <ul className={`g-track ${reverse ? "g-rev" : ""}`} role="list" style={{ animationDuration: `${items.length * 7}s` }}>
        {[0, 1].map((copy) =>
          items.map((p, j) => (
            <li key={`${copy}-${p.src}`} aria-hidden={copy === 1 || undefined} className={copy === 1 ? "g-dup" : undefined}>
              <button
                type="button"
                dir="rtl"
                tabIndex={copy === 1 ? -1 : undefined}
                onClick={(e) => onOpen(offset + j, e.currentTarget)}
                className="group relative block aspect-[3/2] w-[44vw] overflow-hidden rounded-[18px] bg-[var(--stone)] cursor-zoom-in md:w-[27vw] lg:w-[18vw]"
                aria-label={`הגדלת התמונה: ${p.alt}`}
              >
                <Image
                  src={p.src}
                  alt={copy === 1 ? "" : p.alt}
                  fill
                  sizes="(min-width: 1024px) 18vw, (min-width: 768px) 27vw, 44vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-2 start-2 rounded-full bg-[var(--paper)]/90 px-3 py-1 text-sm font-semibold text-[var(--night)]">
                  {p.caption}
                </span>
              </button>
            </li>
          )),
        )}
      </ul>
    </div>
  );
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

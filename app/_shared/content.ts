// התוכן שהעמותה עורכת בדף הניהול (/admin). הקבצים עצמם: content/*.json
// כל צוות מייבא מכאן את מה שהוא צריך, למשל: import { members } from "@/app/_shared/content";
import site from "../../content/site.json";
import campaign from "../../content/campaign.json";
import people from "../../content/people.json";
import gallery from "../../content/gallery.json";
import media from "../../content/media.json";
import letters from "../../content/letters.json";

/* ---------- חברי העמותה (עמוד אודות) ---------- */
export type Member = {
  name: string;
  photo?: string;
  role?: string;
  bio: string[]; // פסקאות
  name_en?: string;
  bio_en?: string;
};

type PersonJson = { name: string; role?: string; photo?: string; bio?: string; name_en?: string; bio_en?: string };

// בדף הניהול הביו הוא תיבת טקסט אחת. שורה ריקה = פסקה חדשה.
const paragraphs = (s = "") =>
  s
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

export const members: Member[] = (people.people as PersonJson[])
  .filter((p) => p.name?.trim())
  .map((p) => ({
    name: p.name.trim(),
    photo: p.photo || undefined,
    role: p.role?.trim() || undefined,
    bio: paragraphs(p.bio),
    name_en: p.name_en || undefined,
    bio_en: p.bio_en || undefined,
  }));

/* ---------- גלריה ---------- */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string; // תיאור לקוראי מסך ולגוגל
  caption: string; // תגית קצרה על התמונה
  credit?: string;
};

type PhotoJson = {
  image: string;
  alt?: string;
  caption?: string;
  credit?: string;
  orientation?: "landscape" | "portrait";
  width?: number;
  height?: number;
};

// תמונה שהועלתה מדף הניהול מגיעה בלי מידות, רק עם "לרוחב / לאורך". המידות כאן קובעות רק את היחס.
const DEFAULT_SIZE = { landscape: { width: 1600, height: 1066 }, portrait: { width: 1067, height: 1600 } };

export const photos: Photo[] = (gallery.photos as PhotoJson[])
  .filter((p) => p.image)
  .map((p) => {
    const size = p.width && p.height ? { width: p.width, height: p.height } : DEFAULT_SIZE[p.orientation || "landscape"];
    return {
      src: p.image,
      ...size,
      alt: p.alt?.trim() || "",
      caption: p.caption?.trim() || "",
      credit: p.credit?.trim() || undefined,
    };
  });

/* ---------- השאר ---------- */
export type MediaItem = { title: string; outlet: string; date?: string; link: string; image?: string };

export { site, campaign, people, letters };
export const mediaItems = media.items as MediaItem[];

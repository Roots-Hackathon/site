// התוכן שהעמותה עורכת בדף הניהול (/admin). הקבצים עצמם: content/*.json
// כל צוות מייבא מכאן את מה שהוא צריך, למשל: import { people } from "@/app/_shared/content";
import site from "../../content/site.json";
import campaign from "../../content/campaign.json";
import people from "../../content/people.json";
import gallery from "../../content/gallery.json";
import media from "../../content/media.json";
import letters from "../../content/letters.json";

export type Album = {
  title: string;
  date: string;
  description?: string;
  cover: string;
  images: { image: string; alt: string }[];
  facebook_link?: string;
};
export type MediaItem = { title: string; outlet: string; date?: string; link: string; image?: string };

export { site, campaign, people, letters };
export const albums = gallery.albums as Album[];
export const mediaItems = media.items as MediaItem[];

import { drafts } from "./drafts";
import { published } from "./published";
import type { Post } from "./types";

// Yayındaki yazılar published.ts'te. drafts.ts içindekiler yalnız yerelde (npm run dev) görünür,
// yayın paketine ve sitemap'e girmez.
export const posts: Post[] = import.meta.env.DEV ? [...published, ...drafts] : published;
export const isDraft = (slug: string) => (import.meta.env.DEV ? drafts.some((d) => d.slug === slug) : false);
export type { Post, Block, Img } from "./types";

export const affiliate = {
  href: "https://runwayml.com",
  code: "okanerunsal25",
};

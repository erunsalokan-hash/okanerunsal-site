// Sayfa değişince sekme başlığını, açıklamayı ve canonical adresi günceller.
import { useEffect } from "react";
import { BASE, metaFor } from "./seo";

function set(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function usePageMeta(pathname: string) {
  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    set('meta[name="robots"]', "content", m.path === "/ai-portfolio/" || m.path === "/links/" ? "noindex, nofollow, noarchive" : "index, follow, max-image-preview:large");
    set('meta[name="description"]', "content", m.description);
    set('link[rel="canonical"]', "href", BASE + m.path);
    set('meta[property="og:title"]', "content", m.title);
    set('meta[property="og:description"]', "content", m.description);
    set('meta[property="og:url"]', "content", BASE + m.path);
    set('meta[property="og:image"]', "content", m.image);
  }, [pathname]);
}

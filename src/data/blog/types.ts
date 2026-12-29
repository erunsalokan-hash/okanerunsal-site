export type Block =
  | { h: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { img: { src: string; alt: string; caption?: string } };

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  description: string; // arama sonucu metni, en çok 160 karakter
  cover?: string;
  blocks: Block[];
};

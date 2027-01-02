// Build sonrası: her sayfa için kendi başlığı, açıklaması, JSON-LD'si ve düz metniyle ayrı index.html,
// ayrıca sitemap.xml, robots.txt ve llms.txt. Adresler 200 döner, arama motorları ve AI tarayıcıları metni görür.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { build } from "esbuild";

// seo.ts ve site.ts TypeScript; esbuild ile tek dosyaya çevirip içe aktarıyoruz.
await build({
  stdin: { contents: `export * from "./src/lib/seo.ts"; export { consult, films, site } from "./src/data/site.ts"; export { posts } from "./src/data/blog/index.ts";`, resolveDir: ".", loader: "ts" },
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: ".seo-tmp.mjs",
  logLevel: "error",
  define: { "import.meta.env.DEV": "false" },
});
const { allPages, linksMeta, portfolioMeta, BASE, consult, films, posts, site } = await import(`./.seo-tmp.mjs?${Date.now()}`);
rmSync(".seo-tmp.mjs");

const template = readFileSync("dist/index.html", "utf8");
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function render(m) {
  const url = BASE + m.path;
  const ld = m.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n    ");
  const html = m.article
    ? template.replace('content="website"', 'content="article"').replace("<!--seo-jsonld-->", `<meta property="article:published_time" content="${m.article.published}" />\n    <!--seo-jsonld-->`)
    : template;
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${attr(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(m.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${attr(m.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${attr(m.description)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${m.image}"`)
    .replace("<!--seo-jsonld-->", ld)
    .replace(
      "<!--seo-body-->",
      `<div style="max-width:760px;margin:0 auto;padding:140px 24px 80px;color:#8a8a8a;font:15px/1.7 Inter,system-ui,sans-serif">${m.body}</div>`
    );
}

const pages = allPages();
for (const m of pages) {
  const dir = "dist" + m.path;
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "index.html", render(m));
}
// Unlisted portfolio: generate a direct route but never add it to sitemap, RSS or llms.txt.
const portfolio = portfolioMeta();
mkdirSync("dist/ai-portfolio", { recursive: true });
writeFileSync("dist/ai-portfolio/index.html", render(portfolio).replace('content="index, follow, max-image-preview:large"', 'content="noindex, nofollow, noarchive"'));
// Link sayfası: doğrudan adresle açılır, dizine ve sitemap'e girmez.
mkdirSync("dist/links", { recursive: true });
writeFileSync("dist/links/index.html", render(linksMeta()).replace('content="index, follow, max-image-preview:large"', 'content="noindex, follow"'));
// The catalog is supplied by the owner through a private CI secret, not committed to the public GitHub repository.
// This is intentionally direct-link access, NOT authentication: anyone with the route can retrieve the catalog.
const catalogChunks = Array.from({ length: 12 }, (_, i) => process.env[`AI_PORTFOLIO_CATALOG_${String(i+1).padStart(2,"0")}`] ?? "").join("");
const catalogText = catalogChunks || process.env.AI_PORTFOLIO_CATALOG_JSON || "[]";
const portfolioCatalog = JSON.parse(catalogText);
if (!Array.isArray(portfolioCatalog)) throw new Error('AI_PORTFOLIO_CATALOG_JSON must be a JSON array');
// Gömülü kapak resimleri ayrı dosyaya yazılır: liste küçük iner, resimler sırayla gelir.
mkdirSync("dist/ai-portfolio/covers", { recursive: true });
for (const w of portfolioCatalog) {
  const img = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(w?.cover ?? "");
  if (!img) continue;
  const data = Buffer.from(img[2], "base64");
  const name = `${createHash("sha256").update(data).digest("hex").slice(0, 16)}.${img[1] === "jpeg" ? "jpg" : img[1]}`;
  writeFileSync(`dist/ai-portfolio/covers/${name}`, data);
  w.cover = `/ai-portfolio/covers/${name}`;
}
writeFileSync("dist/ai-portfolio/catalog.json", JSON.stringify(portfolioCatalog.filter(w=>w?.id!=="introduction").map(w=>w?.id==="jail-scene"?{...w,title:"AI Hybrid Feature Film",category:"Hybrid Film"}:w)));
// Bilinmeyen adresler: ana sayfa içeriği ama dizine girmesin.
writeFileSync("dist/404.html", render(pages[0]).replace('content="index, follow, max-image-preview:large"', 'content="noindex"'));

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((m) => `  <url><loc>${BASE}${m.path}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);

writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);

// llms.txt: yapay zekâ asistanlarının siteyi kısa ve doğru özetlemesi için (llmstxt.org biçimi).
writeFileSync(
  "dist/llms.txt",
  `# ${site.name}

> Istanbul-based writer-director and AI filmmaker, co-founder of Kaltfilm. Fiction, documentary and AI films. Offers one-on-one AI filmmaking and AI adoption consultation (30 min $40, 60 min $80).

${site.bio.join("\n\n")}

## Consultation

- [AI filmmaking & AI adoption consultation](${BASE}/consultation/): ${consult.intro} ${consult.sessions
    .map((s) => `${s.name}, ${s.length}, ${s.price}.`)
    .join(" ")} Contact: ${site.email}

## Blog

${posts.map((p) => `- [${p.title}](${BASE}/blog/${p.slug}/): ${p.summary}`).join("\n")}

## Films

${films.map((f) => `- [${f.title}](${BASE}/work/${f.slug}/): ${f.kind}, ${f.year}. ${f.logline}`).join("\n")}

## Links

${site.socials.map((s) => `- [${s.label}](${s.href})`).join("\n")}
`
);

writeFileSync(
  "dist/feed.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${attr(site.name)} blog</title><link>${BASE}/blog/</link><description>Notes on making films with AI.</description><language>en</language>${posts
    .map((p) => `<item><title>${attr(p.title)}</title><link>${BASE}/blog/${p.slug}/</link><guid>${BASE}/blog/${p.slug}/</guid><pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate><description>${attr(p.summary)}</description></item>`)
    .join("")}</channel></rss>\n`
);

console.log(`seo pages: ${pages.length}, sitemap, robots.txt, llms.txt`);

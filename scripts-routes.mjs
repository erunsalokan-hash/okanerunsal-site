// Build sonrası: her sayfa için kendi başlığı, açıklaması, JSON-LD'si ve düz metniyle ayrı index.html,
// ayrıca sitemap.xml, robots.txt ve llms.txt. Adresler 200 döner, arama motorları ve AI tarayıcıları metni görür.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { build } from "esbuild";

// seo.ts ve site.ts TypeScript; esbuild ile tek dosyaya çevirip içe aktarıyoruz.
await build({
  stdin: { contents: `export * from "./src/lib/seo.ts"; export { consult, films, site } from "./src/data/site.ts";`, resolveDir: ".", loader: "ts" },
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: ".seo-tmp.mjs",
  logLevel: "error",
});
const { allPages, BASE, consult, films, site } = await import(`./.seo-tmp.mjs?${Date.now()}`);
rmSync(".seo-tmp.mjs");

const template = readFileSync("dist/index.html", "utf8");
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function render(m) {
  const url = BASE + m.path;
  const ld = m.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n    ");
  return template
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

## Films

${films.map((f) => `- [${f.title}](${BASE}/work/${f.slug}/): ${f.kind}, ${f.year}. ${f.logline}`).join("\n")}

## Links

${site.socials.map((s) => `- [${s.label}](${s.href})`).join("\n")}
`
);

console.log(`seo pages: ${pages.length}, sitemap, robots.txt, llms.txt`);

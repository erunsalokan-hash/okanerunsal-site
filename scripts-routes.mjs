// Her film sayfası için dist/work/<slug>/index.html kopyası: adresler 200 döner.
import { readFileSync, mkdirSync, copyFileSync } from "node:fs";
const src = readFileSync("src/data/site.ts", "utf8");
const slugs = [...src.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
for (const s of slugs) {
  mkdirSync(`dist/work/${s}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/work/${s}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
console.log(`routes: ${slugs.length}`);

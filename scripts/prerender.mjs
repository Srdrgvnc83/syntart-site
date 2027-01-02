// Derleme sonrası: TR ve EN sayfalarını hazır HTML olarak yazar, yasal sayfalardaki iletişim alanlarını doldurur.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { legalTokens, renderPages } from "../.ssr/entry-server.js";

const dist = new URL("../dist/", import.meta.url);
const legal = new URL("../legal/", import.meta.url);

const template = await readFile(new URL("index.html", dist), "utf8");
// Kart listesi hatalıysa derleme burada durur.
const demos = JSON.parse(await readFile(new URL("demos.json", dist), "utf8"));
const demosScript = JSON.stringify(demos).replace(/</g, "\\u003c");
const pages = renderPages(demos);
for (const { lang, path, head, html } of pages) {
  // "/en/" -> en/index.html, "/urun/x" -> urun/x.html (Cloudflare uzantısız adreste açar)
  const file = new URL(`.${path}${path.endsWith("/") ? "index" : ""}.html`, dist);
  await mkdir(new URL(".", file), { recursive: true });
  const page = template
    .replace('<html lang="tr">', () => `<html lang="${lang}">`)
    .replace("<!--app-head-->", () => head)
    .replace("<!--app-html-->", () => html)
    .replace("<!--app-demos-->", () => demosScript);
  if (page.includes("<!--app-")) throw new Error(`${path}: şablon alanı doldurulamadı`);
  await writeFile(file, page);
}

// Ürün sayfaları site haritasına kendiliğinden eklenir.
const sitemap = new URL("sitemap.xml", dist);
const today = new Date().toISOString().slice(0, 10);
const productUrls = pages
  .filter((p) => p.path.includes("/urun/"))
  .map((p) => `  <url><loc>https://syntartstudio.com${p.path}</loc><lastmod>${today}</lastmod></url>\n`)
  .join("");
await writeFile(sitemap, (await readFile(sitemap, "utf8")).replace("</urlset>", () => `${productUrls}</urlset>`));

for (const file of await readdir(legal)) {
  const source = await readFile(new URL(file, legal), "utf8");
  const page = source.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in legalTokens)) throw new Error(`${file}: bilinmeyen alan {{${key}}}`);
    return legalTokens[key];
  });
  await writeFile(new URL(file, dist), page);
}

await rm(new URL("../.ssr/", import.meta.url), { recursive: true });

console.log(`Hazır: ${pages.map((p) => p.path).join(", ")} ve yasal sayfalar`);

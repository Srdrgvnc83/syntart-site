// Derleme sonrası: TR ve EN sayfalarını hazır HTML olarak yazar, yasal sayfalardaki iletişim alanlarını doldurur.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { legalTokens, missing, pages } from "../.ssr/entry-server.js";

const dist = new URL("../dist/", import.meta.url);
const legal = new URL("../legal/", import.meta.url);

const template = await readFile(new URL("index.html", dist), "utf8");
for (const { lang, path, head, html } of pages) {
  const dir = new URL(`.${path}`, dist);
  await mkdir(dir, { recursive: true });
  const page = template
    .replace('<html lang="tr">', () => `<html lang="${lang}">`)
    .replace("<!--app-head-->", () => head)
    .replace("<!--app-html-->", () => html);
  if (page.includes("<!--app-")) throw new Error(`${path}: şablon alanı doldurulamadı`);
  await writeFile(new URL("index.html", dir), page);
}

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
if (missing.length) {
  console.warn(`\nUYARI: src/config/site.ts içinde doldurulmamış alan var: ${missing.join(", ")}\n`);
}

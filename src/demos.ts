import { useEffect, useState } from "react";
import type { Lang } from "./i18n";

export type Shot = {
  url: string;
  caption: string;
  /** Dikey telefon görüntüsü (390×844). Yoksa 16:9 kabul edilir. */
  portrait?: boolean;
};

/** Ürün detay sayfasının içeriği; hepsi isteğe bağlı. */
type Detail = {
  summary?: string;
  gallery?: Shot[];
  features?: string[];
  specs?: string[];
};

/** public/demos.json içindeki bir kart. image ya da url boş ("") bırakılabilir. */
export type Demo = Detail & {
  title: string;
  image: string;
  stack: string[];
  url: string;
  /** Detay sayfasının adresi: /urun/<slug>. Yalnızca url doluysa sayfa açılır. */
  slug?: string;
  /** İngilizce sayfada üstteki detay alanlarının yerine geçer. */
  en?: Detail;
};

const isStrings = (x: unknown) => Array.isArray(x) && x.every((s) => typeof s === "string");
const isShot = (x: unknown) => {
  if (typeof x !== "object" || x === null) return false;
  const { url, caption, portrait } = x as Record<string, unknown>;
  return (
    typeof url === "string" && typeof caption === "string" && (portrait === undefined || typeof portrait === "boolean")
  );
};
const isDetail = (x: unknown) => {
  if (typeof x !== "object" || x === null) return false;
  const { summary, gallery, features, specs } = x as Record<string, unknown>;
  return (
    (summary === undefined || typeof summary === "string") &&
    (gallery === undefined || (Array.isArray(gallery) && gallery.every(isShot))) &&
    (features === undefined || isStrings(features)) &&
    (specs === undefined || isStrings(specs))
  );
};

const isDemo = (d: unknown): d is Demo => {
  if (!isDetail(d)) return false;
  const { title, image, stack, url, slug, en } = d as Record<string, unknown>;
  return (
    typeof title === "string" &&
    title !== "" &&
    typeof image === "string" &&
    isStrings(stack) &&
    typeof url === "string" &&
    (url === "" || url.startsWith("https://")) &&
    (slug === undefined || (typeof slug === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))) &&
    (en === undefined || isDetail(en))
  );
};

/** Dosyanın tamamı kurallara uymuyorsa hata verir; yarım liste göstermez. */
export function parseDemos(data: unknown): Demo[] {
  if (!Array.isArray(data)) throw new Error("demos.json bir liste olmalı");
  const slugs = new Set<string>();
  data.forEach((d, i) => {
    if (!isDemo(d)) throw new Error(`demos.json: ${i + 1}. kayıt eksik ya da hatalı`);
    if (d.slug && slugs.has(d.slug)) throw new Error(`demos.json: "${d.slug}" slug'ı iki kez kullanılmış`);
    if (d.slug) slugs.add(d.slug);
  });
  return data;
}

export const hasDetail = (d: Demo): d is Demo & { slug: string } => Boolean(d.slug && d.url);

export const localized = (d: Demo, lang: Lang): Demo => (lang === "en" ? { ...d, ...d.en } : d);

/**
 * Sayfa, derleme anındaki listeyle hazır gelir; ardından yayındaki demos.json okunur.
 * Dosya okunamazsa eldeki liste kalır.
 */
export function useDemos(initial: Demo[]): Demo[] {
  const [demos, setDemos] = useState(initial);
  useEffect(() => {
    const abort = new AbortController();
    fetch("/demos.json", { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`demos.json: HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => setDemos(parseDemos(data)))
      .catch((error) => {
        if (!abort.signal.aborted) console.error(error);
      });
    return () => abort.abort();
  }, []);
  return demos;
}

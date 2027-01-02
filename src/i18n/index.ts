import { en } from "./en";
import { tr, type Dictionary } from "./tr";

export type Lang = "tr" | "en";
export type { Dictionary };

export const dictionaries: Record<Lang, Dictionary> = { tr, en };
export const langPath: Record<Lang, string> = { tr: "/", en: "/en/" };
export const productPath = (lang: Lang, slug: string) => `${langPath[lang]}urun/${slug}`;

/** slug varsa ürün detay sayfası, yoksa ana sayfa. */
export type Route = { lang: Lang; slug?: string };
export const routeFromPath = (path: string): Route => ({
  lang: /^\/en(\/|$)/.test(path) ? "en" : "tr",
  slug: path.match(/\/urun\/([a-z0-9-]+)/)?.[1],
});

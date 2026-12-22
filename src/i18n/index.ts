import { en } from "./en";
import { tr, type Dictionary } from "./tr";

export type Lang = "tr" | "en";
export type { Dictionary };

export const dictionaries: Record<Lang, Dictionary> = { tr, en };
export const langPath: Record<Lang, string> = { tr: "/", en: "/en/" };
export const langFromPath = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? "en" : "tr");

export const serviceIds = ["web", "video", "tools"] as const;
export type ServiceId = (typeof serviceIds)[number];

import { useEffect, useState } from "react";

/** public/demos.json içindeki bir kart. image ya da url boş ("") bırakılabilir. */
export type Demo = {
  title: string;
  image: string;
  stack: string[];
  url: string;
};

const isDemo = (d: unknown): d is Demo => {
  if (typeof d !== "object" || d === null) return false;
  const { title, image, stack, url } = d as Record<string, unknown>;
  return (
    typeof title === "string" &&
    title !== "" &&
    typeof image === "string" &&
    Array.isArray(stack) &&
    stack.every((s) => typeof s === "string") &&
    typeof url === "string" &&
    (url === "" || url.startsWith("https://"))
  );
};

/** Dosyanın tamamı kurallara uymuyorsa hata verir; yarım liste göstermez. */
export function parseDemos(data: unknown): Demo[] {
  if (!Array.isArray(data)) throw new Error("demos.json bir liste olmalı");
  data.forEach((d, i) => {
    if (!isDemo(d)) throw new Error(`demos.json: ${i + 1}. kayıt eksik ya da hatalı`);
  });
  return data;
}

/**
 * Sayfa, derleme anındaki listeyle hazır gelir; ardından yayındaki demos.json okunur.
 * Böylece dosya değişince siteyi yeniden derlemek gerekmez. Dosya okunamazsa eldeki liste kalır.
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

import { useCallback, useState } from "react";
import type { Demo } from "../demos";
import type { Dictionary } from "../i18n";

function Screenshot({ src, alt, placeholder }: { src: string; alt: string; placeholder: string }) {
  const [failed, setFailed] = useState(false);
  // Sayfa hazır HTML ile geldiği için görsel, React devreye girmeden önce hata vermiş olabilir.
  const checkEarlyError = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.currentSrc && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (!src || failed) {
    return (
      <div className="flex aspect-video items-center justify-center bg-surface p-4 text-center font-mono text-[0.8125rem] text-muted">
        {placeholder}
      </div>
    );
  }
  return (
    <img
      ref={checkEarlyError}
      src={src}
      alt={alt}
      width={1280}
      height={720}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="aspect-video w-full bg-surface object-cover object-top"
    />
  );
}

export function DemoCard({ demo, t }: { demo: Demo; t: Dictionary }) {
  return (
    <li className="flex min-w-0 flex-col border border-line bg-surface">
      <div className="border-b border-line">
        <Screenshot
          key={demo.image}
          src={demo.image}
          alt={`${demo.title} — ${t.a11y.screenshot}`}
          placeholder={t.noImage}
        />
      </div>
      <div className="flex grow flex-col p-5">
        <h2 className="font-mono text-lg leading-snug font-bold break-words">{demo.title}</h2>
        {/* Tek satır: sığmayan rozet yarım kesilmez, alt satıra düşüp gizlenir. */}
        <ul className="mt-3 flex h-7 flex-wrap gap-x-2 overflow-hidden">
          {demo.stack.map((item) => (
            <li
              key={item}
              className="flex h-7 items-center border border-line px-2 font-mono text-xs whitespace-nowrap text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-4 font-mono text-sm">
          {demo.url ? (
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-bold text-copper underline-offset-4 hover:underline"
            >
              {t.viewLive} →
              <span className="sr-only">
                {" "}
                {demo.title} ({t.a11y.newTab})
              </span>
            </a>
          ) : (
            <p className="flex min-h-11 items-center text-muted">{t.inPreparation}</p>
          )}
        </div>
      </div>
    </li>
  );
}

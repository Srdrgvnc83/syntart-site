import { hasDetail, type Demo } from "../demos";
import { productPath, type Dictionary, type Lang } from "../i18n";
import { Screenshot } from "./Screenshot";

export function DemoCard({ demo, t, lang }: { demo: Demo; t: Dictionary; lang: Lang }) {
  return (
    <li
      className={`relative flex min-w-0 flex-col border border-line bg-surface ${hasDetail(demo) ? "hover:border-copper" : ""}`}
    >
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
        <div className="mt-4 flex flex-wrap gap-x-6 font-mono text-sm">
          {/* Bağlantının tıklama alanı bütün kartı kaplar; "Canlı Gör" onun üstünde kalır. */}
          {hasDetail(demo) && (
            <a
              href={productPath(lang, demo.slug)}
              className="inline-flex min-h-11 items-center font-bold text-copper underline-offset-4 after:absolute after:inset-0 hover:underline"
            >
              {t.viewDetail} →<span className="sr-only"> {demo.title}</span>
            </a>
          )}
          {demo.url ? (
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex min-h-11 items-center font-bold text-copper underline-offset-4 hover:underline"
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

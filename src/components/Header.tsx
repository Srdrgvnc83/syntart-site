import { site } from "../config/site";
import { langPath, type Dictionary, type Lang } from "../i18n";

export function Header({ t, lang, liveUrl }: { t: Dictionary; lang: Lang; liveUrl: string | undefined }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground">
      <div className="wrap flex h-16 items-center justify-between gap-2 font-mono text-[0.8125rem] sm:grid sm:grid-cols-[1fr_auto_1fr] sm:text-sm">
        <a
          href={langPath[lang]}
          aria-label={t.a11y.home}
          className="flex min-h-11 items-center font-bold whitespace-nowrap sm:justify-self-start sm:text-lg"
        >
          {site.name}
        </a>
        <nav aria-label={t.a11y.mainNav}>
          <a href={`${langPath[lang]}#kapsam`} className="flex min-h-11 items-center px-1 text-muted hover:text-text sm:px-3">
            {t.products}
          </a>
        </nav>
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn-copper sm:justify-self-end">
            {t.liveDemo}
            <span className="sr-only"> ({t.a11y.newTab})</span>
          </a>
        )}
      </div>
    </header>
  );
}

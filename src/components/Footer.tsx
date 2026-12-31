import { site } from "../config/site";
import { langPath, type Dictionary, type Lang } from "../i18n";

export function Footer({ t, lang }: { t: Dictionary; lang: Lang }) {
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:text-text hover:underline";
  return (
    <footer className="border-t border-line font-mono text-[0.8125rem] text-muted">
      <div className="wrap flex flex-col py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex min-h-11 items-center">
          {site.name} — {site.locationLabel[lang]}
        </p>
        <p className="flex items-center gap-2">
          <a href={langPath[lang]} className={link}>
            {new URL(site.url).host}
          </a>
          <span aria-hidden="true">/</span>
          <a href={`mailto:${site.email}`} className={link}>
            {t.contact}
          </a>
        </p>
      </div>
    </footer>
  );
}

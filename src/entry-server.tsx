import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { site } from "./config/site";
import { hasDetail, parseDemos } from "./demos";
import { langPath, productPath, type Lang, type Route } from "./i18n";
import { renderHead, renderProductHead } from "./seo";

export const renderPages = (data: unknown) => {
  const demos = parseDemos(data);
  const langs = Object.keys(langPath) as Lang[];
  const render = (route: Route) =>
    renderToString(
      <StrictMode>
        <App route={route} initialDemos={demos} />
      </StrictMode>,
    );
  return [
    ...langs.map((lang) => ({ lang, path: langPath[lang], head: renderHead(lang), html: render({ lang }) })),
    ...demos.filter(hasDetail).flatMap((demo) =>
      langs.map((lang) => ({
        lang,
        path: productPath(lang, demo.slug),
        head: renderProductHead(lang, demo),
        html: render({ lang, slug: demo.slug }),
      })),
    ),
  ];
};

/** legal/*.html içindeki {{...}} alanları. */
export const legalTokens: Record<string, string> = {
  CONTROLLER: `${site.name} — ${site.owner}`,
  EMAIL: `<a href="mailto:${site.email}">${site.email}</a>`,
};

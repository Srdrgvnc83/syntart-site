import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { site } from "./config/site";
import { parseDemos } from "./demos";
import { langPath, type Lang } from "./i18n";
import { renderHead } from "./seo";

export const renderPages = (data: unknown) => {
  const demos = parseDemos(data);
  return (Object.keys(langPath) as Lang[]).map((lang) => ({
    lang,
    path: langPath[lang],
    head: renderHead(lang),
    html: renderToString(
      <StrictMode>
        <App lang={lang} initialDemos={demos} />
      </StrictMode>,
    ),
  }));
};

/** legal/*.html içindeki {{...}} alanları. */
export const legalTokens: Record<string, string> = {
  CONTROLLER: `${site.name} — ${site.owner}`,
  EMAIL: `<a href="mailto:${site.email}">${site.email}</a>`,
};

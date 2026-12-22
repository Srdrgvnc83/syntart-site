import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { site } from "./config/site";
import { langPath, type Lang } from "./i18n";
import { mailUrl } from "./lib/contact";
import { renderHead } from "./seo";

export const pages = (Object.keys(langPath) as Lang[]).map((lang) => ({
  lang,
  path: langPath[lang],
  head: renderHead(lang),
  html: renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  ),
}));

/** legal/*.html içindeki {{...}} alanları. */
export const legalTokens: Record<string, string> = {
  CONTROLLER: `${site.name} — ${site.owner}`,
  EMAIL: `<a href="${mailUrl()}">${site.email}</a>`,
};

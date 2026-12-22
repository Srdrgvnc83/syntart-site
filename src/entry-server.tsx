import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { langPath, type Lang } from "./i18n";
import { email, whatsapp, whatsappDisplay } from "./lib/contact";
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

const pending = "(yakında eklenecek)";

/** legal/*.html içindeki {{...}} alanları. */
export const legalTokens: Record<string, string> = {
  EMAIL: email ? `<a href="mailto:${email}">${email}</a>` : pending,
  WHATSAPP: whatsapp ? `<a href="https://wa.me/${whatsapp}">${whatsappDisplay}</a>` : pending,
};

export const missing = [!email && "email", !whatsapp && "whatsappNumber"].filter(Boolean) as string[];

import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { langFromPath } from "./i18n";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App lang={langFromPath(location.pathname)} />
  </StrictMode>
);

// Yayında sayfa hazır HTML ile gelir; geliştirme sunucusunda boş başlar.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

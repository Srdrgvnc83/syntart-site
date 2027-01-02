import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { routeFromPath } from "./i18n";
import "./index.css";

const root = document.getElementById("root")!;
// Yayında sayfa hazır HTML ile gelir; geliştirme sunucusunda boş başlar, kartlar demos.json'dan dolar.
const prerendered = root.firstElementChild !== null;
const initialDemos = prerendered ? JSON.parse(document.getElementById("demos")!.textContent!) : [];
const app = (
  <StrictMode>
    <App route={routeFromPath(location.pathname)} initialDemos={initialDemos} />
  </StrictMode>
);

if (prerendered) hydrateRoot(root, app);
else createRoot(root).render(app);

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Derlenen dosyalar /_app altında; /assets ve /fonts sabit adresli dosyalar için.
  build: { assetsDir: "_app" },
});

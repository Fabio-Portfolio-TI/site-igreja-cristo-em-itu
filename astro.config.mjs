// Configuração do site da Igreja de Cristo em Itu
// Não é preciso mexer aqui para trocar textos, fotos ou horários.
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Endereços extras liberados apenas no servidor de desenvolvimento (preview).
// Em produção o site é servido pelo host de hospedagem.
const hostsPreview = (process.env.PREVIEW_HOSTS ?? "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

export default defineConfig({
  site: "https://cristoemitu.com.br",
  server: {
    allowedHosts: hostsPreview,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

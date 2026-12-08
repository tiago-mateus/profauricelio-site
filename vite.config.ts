import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin, type PreviewServer, type ViteDevServer } from "vite";

function cleanPageRoutes(): Plugin {
  return {
    name: "clean-page-routes",
    configureServer(server: ViteDevServer) {
      server.middlewares.use((request, _response, next) => {
        if (request.url?.match(/^\/(meuscandidatos|links|artigos(?:\/maria-e-a-arte-de-educar)?|historia-de-itaitinga|educacao-em-debate|politica-sem-complicacao|contato)(\?|$)/)) {
          request.url = request.url.replace(/^(\/[^?]+)(\?|$)/, "$1/$2");
        }
        next();
      });
    },
    configurePreviewServer(server: PreviewServer) {
      server.middlewares.use((request, _response, next) => {
        if (request.url?.match(/^\/(meuscandidatos|links|artigos(?:\/maria-e-a-arte-de-educar)?|historia-de-itaitinga|educacao-em-debate|politica-sem-complicacao|contato)(\?|$)/)) {
          request.url = request.url.replace(/^(\/[^?]+)(\?|$)/, "$1/$2");
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [cleanPageRoutes(), react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
  },
  preview: {
    host: "0.0.0.0",
  },
  build: {
    target: "es2022",
    cssMinify: "lightningcss",
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        candidates: resolve(import.meta.dirname, "meuscandidatos/index.html"),
        links: resolve(import.meta.dirname, "links/index.html"),
        articles: resolve(import.meta.dirname, "artigos/index.html"),
        maria: resolve(import.meta.dirname, "artigos/maria-e-a-arte-de-educar/index.html"),
        history: resolve(import.meta.dirname, "historia-de-itaitinga/index.html"),
        education: resolve(import.meta.dirname, "educacao-em-debate/index.html"),
        politics: resolve(import.meta.dirname, "politica-sem-complicacao/index.html"),
        contact: resolve(import.meta.dirname, "contato/index.html"),
      },
    },
  },
});

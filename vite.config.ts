import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin, type PreviewServer, type ViteDevServer } from "vite";

function cleanCandidateRoute(): Plugin {
  return {
    name: "clean-candidate-route",
    configureServer(server: ViteDevServer) {
      server.middlewares.use((request, _response, next) => {
        if (request.url === "/meuscandidatos") request.url = "/meuscandidatos/";
        next();
      });
    },
    configurePreviewServer(server: PreviewServer) {
      server.middlewares.use((request, _response, next) => {
        if (request.url === "/meuscandidatos") request.url = "/meuscandidatos/";
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [cleanCandidateRoute(), react(), tailwindcss()],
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
      },
    },
  },
});

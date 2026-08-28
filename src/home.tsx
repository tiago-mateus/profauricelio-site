import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { HomePage } from "./sections/HomePage";
import "./styles/global.css";

const root = document.getElementById("root");

if (!root) throw new Error("Elemento raiz não encontrado.");

const page = (
  <StrictMode>
    <HomePage />
  </StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, page);
} else {
  createRoot(root).render(page);
}

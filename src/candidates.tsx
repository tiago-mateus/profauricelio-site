import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { CandidatesPage } from "./sections/CandidatesPage";
import "./styles/global.css";

const root = document.getElementById("root");

if (!root) throw new Error("Elemento raiz não encontrado.");

const page = (
  <StrictMode>
    <CandidatesPage />
  </StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, page);
} else {
  createRoot(root).render(page);
}

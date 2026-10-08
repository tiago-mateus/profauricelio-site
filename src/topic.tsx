import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { TopicPage } from "./sections/TopicPage";
import "./styles/global.css";

const root = document.getElementById("root");
if (!root) throw new Error("Elemento raiz não encontrado.");
const page = <StrictMode><TopicPage pathname={window.location.pathname} /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);

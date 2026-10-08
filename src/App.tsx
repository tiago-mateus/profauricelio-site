import { CandidatesPage } from "./sections/CandidatesPage";
import { HomePage } from "./sections/HomePage";
import { LinksPage } from "./sections/LinksPage";
import { TopicPage, topics } from "./sections/TopicPage";

export function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/links") return <LinksPage />;
  if (path in topics || path === "/artigos" || path === "/contato") return <TopicPage pathname={path} />;
  return path === "/meuscandidatos" ? <CandidatesPage /> : <HomePage />;
}

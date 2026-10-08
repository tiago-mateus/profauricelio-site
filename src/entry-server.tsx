import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { CandidatesPage } from "./sections/CandidatesPage";
import { HomePage } from "./sections/HomePage";
import { LinksPage } from "./sections/LinksPage";
import { TopicPage, topics } from "./sections/TopicPage";

export function render(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const page: ReactNode = normalizedPath === "/links"
    ? <LinksPage />
    : normalizedPath in topics || normalizedPath === "/artigos" || normalizedPath === "/contato"
      ? <TopicPage pathname={normalizedPath} />
      : normalizedPath === "/meuscandidatos" ? <CandidatesPage /> : <HomePage />;

  return renderToString(<StrictMode>{page}</StrictMode>);
}

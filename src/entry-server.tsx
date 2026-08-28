import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { CandidatesPage } from "./sections/CandidatesPage";
import { HomePage } from "./sections/HomePage";

export function render(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const page: ReactNode = normalizedPath === "/meuscandidatos" ? <CandidatesPage /> : <HomePage />;

  return renderToString(<StrictMode>{page}</StrictMode>);
}

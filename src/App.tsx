import { CandidatesPage } from "./sections/CandidatesPage";
import { HomePage } from "./sections/HomePage";

export function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return path === "/meuscandidatos" ? <CandidatesPage /> : <HomePage />;
}

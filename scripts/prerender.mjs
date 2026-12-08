import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const serverEntry = resolve("node_modules/.cache/profauricelio-prerender/entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);

const routes = [
  { pathname: "/", output: resolve("dist/index.html") },
  { pathname: "/meuscandidatos", output: resolve("dist/meuscandidatos/index.html") },
  { pathname: "/links", output: resolve("dist/links/index.html") },
  { pathname: "/artigos/maria-e-a-arte-de-educar", output: resolve("dist/artigos/maria-e-a-arte-de-educar/index.html") },
  ...["artigos", "historia-de-itaitinga", "educacao-em-debate", "politica-sem-complicacao", "contato"].map((slug) => ({ pathname: `/${slug}`, output: resolve(`dist/${slug}/index.html`) })),
];

for (const route of routes) {
  const template = await readFile(route.output, "utf8");
  const placeholder = '<div id="root"></div>';

  if (!template.includes(placeholder)) {
    throw new Error(`Placeholder de renderização não encontrado em ${route.output}.`);
  }

  const html = template.replace(placeholder, `<div id="root">${render(route.pathname)}</div>`);
  await writeFile(route.output, html);
}

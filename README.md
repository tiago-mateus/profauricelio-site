# Professor Auricélio

Migração independente e otimizada do site institucional do Professor Auricélio.

## Tecnologias

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Lucide React

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

O build é gerado em `dist/` com HTML pré-renderizado para a página inicial e para `/meuscandidatos`. Cada página carrega apenas o seu ponto de entrada JavaScript e é hidratada no navegador para preservar as interações.

## Deploy na Vercel

Conecte este repositório à Vercel e use:

- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

O arquivo `vercel.json` padroniza URLs sem barra final e define cache longo para assets versionados. Valide primeiro a URL temporária da Vercel; só depois aponte o DNS de `profauricelio.com`.

Após publicar em produção, envie `https://profauricelio.com/sitemap.xml` no Google Search Console e solicite a indexação das duas páginas canônicas.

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

O build é gerado em `dist/` com HTML pré-renderizado para oito páginas: `/`, `/meuscandidatos`, `/links`, `/artigos`, `/historia-de-itaitinga`, `/educacao-em-debate`, `/politica-sem-complicacao` e `/contato`. Cada página carrega o seu ponto de entrada JavaScript e é hidratada no navegador para preservar as interações.

## Central de links

`/links` apresenta a foto de `public/perfil.jpg` e seis destinos: artigos, história de Itaitinga, educação, política, trajetória (`/#trajetoria`) e contato. A extensão mantém a paleta e as fontes existentes em `src/styles/global.css`: azul profundo, papel, dourado, Georgia nos títulos e Trebuchet MS no corpo.

As novas páginas temáticas contêm textos introdutórios, não pesquisas fornecidas ou assinadas pelo professor. A página de história inclui referência ao IBGE; o contato direciona ao Instagram já utilizado no site.

## Deploy na Vercel

Conecte este repositório à Vercel e use:

- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

O arquivo `vercel.json` padroniza URLs sem barra final e define cache longo para assets versionados. Valide primeiro a URL temporária da Vercel; só depois aponte o DNS de `profauricelio.com`.

Após publicar em produção, envie `https://profauricelio.com/sitemap.xml` no Google Search Console e solicite a indexação das oito páginas canônicas.

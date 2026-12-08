import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "../components/SiteShell";
import { mariaArticle } from "../articles";
import { ArticleFeature, ArticleImage } from "../components/ArticleFeature";

export const topics = {
  [mariaArticle.path]: mariaArticle,
  "/historia-de-itaitinga": {
    title: "História de Itaitinga",
    intro: "Conhecer a cidade é também conhecer as pessoas que a construíram.",
    sections: [
      { title: "Da memória à história", text: "Fotografias, documentos, relatos de moradores e registros públicos ajudam a compreender as transformações de uma cidade. Cada fonte oferece uma perspectiva: comparar essas versões é parte do trabalho de pesquisar a história local." },
      { title: "A emancipação do município", text: "Itaitinga foi elevada à categoria de município em 27 de março de 1992, pela Lei Estadual nº 11.927, com território desmembrado de Pacatuba. Esse marco ajuda a situar a história administrativa da cidade, que também precisa ser compreendida a partir da vida de suas comunidades." },
      { title: "Preservar para compartilhar", text: "Guardar fotografias com a identificação das pessoas, dos lugares e das datas é uma forma de cuidar da memória coletiva. Conversar com moradores de diferentes gerações amplia o olhar sobre os bairros, as escolas e os espaços de convivência." },
    ],
    source: { label: "Histórico de Itaitinga — IBGE", href: "https://www.ibge.gov.br/biblioteca/visualizacao/dtb/ceara/itaitinga.pdf" },
  },
  "/educacao-em-debate": {
    title: "Educação em Debate",
    intro: "Um espaço para pensar a escola, a aprendizagem e a relação entre educação e comunidade.",
    sections: [
      { title: "Aprender a fazer perguntas", text: "A aprendizagem ganha sentido quando o estudante consegue relacionar o que estuda às questões do cotidiano. Ler, perguntar, investigar e conversar sobre diferentes interpretações são caminhos para construir conhecimento." },
      { title: "A leitura como encontro", text: "Ler envolve mais do que reconhecer palavras. Significa compreender contextos, confrontar ideias e desenvolver interpretações. Na escola e fora dela, compartilhar leituras abre espaço para a escuta e para novas perguntas." },
      { title: "Escola e comunidade", text: "A experiência de uma comunidade pode fazer parte da sala de aula: a história de um bairro, as lembranças de seus moradores e os desafios do território oferecem temas para pesquisa e diálogo. Essa aproximação valoriza os saberes que os estudantes trazem consigo." },
    ],
  },
  "/politica-sem-complicacao": {
    title: "Política sem Complicação",
    intro: "Participar da vida pública começa por fazer perguntas e buscar informação.",
    sections: [
      { title: "Comece pelo que está perto", text: "A escola, os espaços de convivência e as necessidades do bairro são pontos de partida para conversar sobre a vida pública. Identificar um problema, ouvir quem é afetado e compreender as propostas em discussão ajuda a qualificar a participação." },
      { title: "Informação antes de opinião", text: "Ao encontrar uma afirmação sobre um tema público, procure sua origem, observe a data e leia o contexto completo. Diferenciar fatos, interpretações e propostas ajuda a evitar conclusões baseadas apenas em uma manchete ou em um trecho compartilhado." },
      { title: "Diálogo com responsabilidade", text: "Discordar faz parte da convivência democrática. Explicar os motivos de uma posição, escutar outras experiências e avaliar argumentos permite discutir ideias com respeito às pessoas. A participação também se constrói nesse exercício cotidiano." },
    ],
  },
} as const;

export function TopicPage({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const topic = topics[path as keyof typeof topics];
  const isArticles = path === "/artigos";
  const isMariaArticle = path === mariaArticle.path;
  const title = isArticles ? "Artigos e pesquisas" : topic?.title ?? "Entre em contato";
  const intro = isArticles
    ? "Leituras sobre educação, história e cidadania."
    : topic?.intro ?? "Para conversar com o Professor Auricélio, compartilhar uma ideia ou enviar um convite, acesse o perfil no Instagram e envie uma mensagem.";

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader light />
      <main className={`topic-page page-shell${isMariaArticle ? " article-page" : ""}`} id="conteudo">
        <a className="topic-back" href={isMariaArticle ? "/artigos" : "/links"}>
          <ArrowLeft size={16} aria-hidden="true" /> {isMariaArticle ? "Voltar aos artigos" : "Todos os links"}
        </a>
        {isMariaArticle ? (
          <header className="article-masthead">
            <div>
              <p className="article-category">{mariaArticle.category}</p>
              <h1>{title}</h1>
              <p className="topic-intro">{mariaArticle.subtitle}</p>
              <p className="article-byline">
                <strong>{mariaArticle.author}</strong>
                <time dateTime={mariaArticle.publishedAt}>{mariaArticle.publicationDate}</time>
              </p>
            </div>
            <figure className="article-cover">
              <ArticleImage cover={mariaArticle.cover} sizes="(min-width: 1200px) 740px, (min-width: 761px) 62vw, 94vw" priority />
              <figcaption>
                <cite>{mariaArticle.cover.title}</cite> · {mariaArticle.cover.credit}.{" "}
                <a href={mariaArticle.cover.source}>Wikimedia Commons</a>
              </figcaption>
            </figure>
          </header>
        ) : (
          <>
            <h1>{title}</h1>
            <p className="topic-intro">{intro}</p>
          </>
        )}
        {isArticles ? (
          <>
            <ArticleFeature article={mariaArticle} heading="h2" priority />
            <section className="article-guides" aria-labelledby="guias-titulo">
              <h2 id="guias-titulo">Guias temáticos</h2>
              <nav className="topic-index" aria-label="Guias temáticos">
                {Object.entries(topics).filter(([href]) => href !== mariaArticle.path).map(([href, item]) => (
                  <a href={href} key={href}><span><strong>{item.title}</strong><span>{item.intro}</span></span><ArrowUpRight size={22} aria-hidden="true" /></a>
                ))}
              </nav>
            </section>
          </>
        ) : topic ? (
          <article className="topic-content" aria-label={topic.title}>
            {"opening" in topic && (
              <div className="article-opening">
                {topic.opening.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            )}
            {topic.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {"paragraphs" in section
                  ? section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                  : <p>{section.text}</p>}
              </section>
            ))}
            {"source" in topic && <p className="topic-source">Fonte: <a href={topic.source.href}>{topic.source.label}</a></p>}
            {"references" in topic && (
              <section className="article-references" aria-labelledby="referencias">
                <h2 id="referencias">Referências</h2>
                <ul>
                  {topic.references.map(({ author, title: referenceTitle, details, href }) => (
                    <li key={href}>
                      {author} <cite><a href={href}>{referenceTitle}</a></cite> {details} Acesso em: 8 dez. 2026.
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        ) : (
          <a className="topic-contact" href="https://www.instagram.com/profauricelio/">Fale com @profauricelio <ArrowUpRight size={20} aria-hidden="true" /></a>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

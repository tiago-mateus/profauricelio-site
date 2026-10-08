import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "../components/SiteShell";

export const topics = {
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
  const title = isArticles ? "Artigos e pesquisas" : topic?.title ?? "Entre em contato";

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader light />
      <main className="topic-page page-shell" id="conteudo">
        <a className="topic-back" href="/links"><ArrowLeft size={16} aria-hidden="true" /> Todos os links</a>
        <h1>{title}</h1>
        <p className="topic-intro">
          {isArticles
            ? "Leituras sobre história, educação e cidadania. Escolha um tema para começar."
            : topic?.intro ?? "Para conversar com o Professor Auricélio, compartilhar uma ideia ou enviar um convite, acesse o perfil no Instagram e envie uma mensagem."}
        </p>
        {isArticles ? (
          <nav className="topic-index" aria-label="Temas para leitura">
            {Object.entries(topics).map(([href, item]) => (
              <a href={href} key={href}><span><strong>{item.title}</strong><span>{item.intro}</span></span><ArrowUpRight size={22} aria-hidden="true" /></a>
            ))}
          </nav>
        ) : topic ? (
          <article className="topic-content" aria-label={topic.title}>
            {topic.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
            {"source" in topic && <p className="topic-source">Fonte: <a href={topic.source.href}>{topic.source.label}</a></p>}
          </article>
        ) : (
          <a className="topic-contact" href="https://www.instagram.com/profauricelio/">Fale com @profauricelio <ArrowUpRight size={20} aria-hidden="true" /></a>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

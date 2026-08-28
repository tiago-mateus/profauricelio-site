import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "../components/SiteShell";

export function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <main id="conteudo">
        <SiteHeader />
        <section className="hero" aria-labelledby="hero-title">
          <div className="page-shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Educação, comunidade e serviço público</p>
              <h1 id="hero-title">Professor<br /><em>Auricélio</em></h1>
              <p className="hero-lead">Professor, historiador e pedagogo. Uma trajetória construída com presença, diálogo e compromisso com as pessoas de Itaitinga.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#trajetoria">Conheça a trajetória <span aria-hidden="true">↓</span></a>
                <a className="text-link" href="/meuscandidatos/">Meus candidatos <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-frame">
                <picture>
                  <source type="image/webp" srcSet="/professor-auricelio-480.webp 480w, /professor-auricelio-800.webp 800w, /professor-auricelio-1254.webp 1254w" sizes="(max-width: 880px) 88vw, 500px" />
                  <img src="/professor-auricelio.webp" alt="Professor Auricélio sorrindo em uma varanda" width="1254" height="1254" fetchPriority="high" decoding="async" />
                </picture>
              </div>
              <div className="place-stamp" aria-label="Itaitinga, Ceará, minha terra"><span>Itaitinga</span><strong>CE</strong><small>Minha terra</small></div>
            </div>
          </div>
        </section>

        <section className="intro-section" id="sobre" aria-labelledby="sobre-title">
          <div className="page-shell intro-grid">
            <p className="section-kicker">Quem é Auricélio</p>
            <div>
              <h2 id="sobre-title">A educação como caminho.<br /><span>A comunidade como propósito.</span></h2>
              <div className="intro-body">
                <p>Auricélio da Silva Nunes é professor efetivo da rede pública, historiador, pedagogo e mestre em Ciências da Educação. Sua vida profissional é dedicada a ensinar, ouvir e construir oportunidades.</p>
                <p>Em Itaitinga, levou essa mesma vocação para a vida pública. Foi vereador em dois mandatos, sempre mantendo a educação e a proximidade com a população no centro da sua atuação.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="pillars-section" aria-label="Áreas de atuação">
          <div className="page-shell pillars-grid">
            <article className="pillar pillar-featured"><span className="pillar-number">01</span><div><h3>Educação</h3><p>Professor desde 2001, com uma vida dedicada ao conhecimento e à formação de pessoas.</p></div></article>
            <article className="pillar"><span className="pillar-number">02</span><div><h3>Comunidade</h3><p>Escuta próxima, incentivo à leitura e participação na vida cotidiana de Itaitinga.</p></div></article>
            <article className="pillar"><span className="pillar-number">03</span><div><h3>Serviço público</h3><p>Experiência política colocada a serviço do diálogo, da responsabilidade e do bem comum.</p></div></article>
          </div>
        </section>

        <section className="timeline-section" id="trajetoria" aria-labelledby="trajetoria-title">
          <div className="page-shell timeline-grid">
            <div className="timeline-heading"><p className="section-kicker light">Trajetória pública</p><h2 id="trajetoria-title">Experiência que nasce da convivência.</h2><p>Cargos públicos exercidos com respeito à confiança recebida nas urnas e vínculo permanente com a educação.</p></div>
            <ol className="timeline-list">
              <li><span className="year">2001</span><div><h3>Professor da rede pública</h3><p>Início do vínculo efetivo com a educação municipal de Itaitinga.</p></div></li>
              <li><span className="year">2009 — 2012</span><div><h3>Vereador de Itaitinga</h3><p>Primeiro mandato no Legislativo Municipal, eleito em 2008.</p></div></li>
              <li><span className="year">2017 — 2020</span><div><h3>Vereador de Itaitinga</h3><p>Segundo mandato no Legislativo Municipal, eleito em 2016.</p></div></li>
              <li className="timeline-now"><span className="year">Hoje</span><div><h3>Educação e participação cidadã</h3><p>Segue próximo da comunidade, compartilhando ideias e acompanhando a vida da cidade.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="candidates-teaser" aria-labelledby="choices-title">
          <div className="page-shell teaser-inner">
            <div><p className="section-kicker">Eleições 2026</p><h2 id="choices-title">Escolhas feitas com responsabilidade.</h2></div>
            <p>Conheça os candidatos que contam com o apoio do Professor Auricélio para representar Itaitinga e o Ceará.</p>
            <a className="candidates-cta" href="/meuscandidatos/" aria-label="Ver os candidatos apoiados"><span>Ver os candidatos</span><ArrowUpRight aria-hidden="true" size={19} strokeWidth={2} /></a>
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}

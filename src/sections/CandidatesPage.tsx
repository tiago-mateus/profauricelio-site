import { ArrowUpRight } from "lucide-react";
import { CandidateActions } from "../components/CandidateActions";
import { SiteFooter, SiteHeader } from "../components/SiteShell";
import { candidates } from "../content";

export function CandidatesPage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <main className="candidates-page" id="conteudo">
        <SiteHeader light />
        <section className="candidate-hero" aria-labelledby="candidates-title">
          <div className="page-shell candidate-intro">
            <div><p className="candidate-context">Itaitinga · Eleições 2026</p><h1 id="candidates-title">Minhas escolhas<br /><span>para o Ceará.</span></h1></div>
            <div className="candidate-intro-copy"><p>Sou Professor Auricélio. Depois de acompanhar trajetórias e ouvir nossa comunidade, escolhi quem quero ver representando Itaitinga e o Ceará.</p><CandidateActions variant="hero" /></div>
          </div>
          <div className="page-shell quick-ballot" aria-label="Resumo dos candidatos">
            <a href="#ilo-neto"><span>Estadual</span><strong>13999</strong><small>Ilo Neto</small></a>
            <a href="#tainah-marinho"><span>Federal</span><strong>4077</strong><small>Tainah Marinho</small></a>
          </div>
        </section>

        <section className="ballot-section" aria-label="Candidatos apoiados">
          <div className="page-shell ballot-grid">
            {candidates.map((candidate) => (
              <article className={`candidate-card ${candidate.kind}`} id={candidate.anchor} key={candidate.number}>
                <div className="candidate-label"><span>{candidate.office}</span><span className="party-chip">{candidate.party}</span></div>
                <p className="candidate-number" aria-label={`Número ${candidate.number}`}>{candidate.number}</p>
                <h2>{candidate.name}</h2><p className="candidate-role">{candidate.signature}</p>
                <div className="candidate-reason"><span>Por que apoio</span><p>{candidate.reason}</p><a className="candidate-link" href={candidate.href} target="_blank" rel="noreferrer">Perfil oficial <ArrowUpRight aria-hidden="true" size={19} /></a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="support-profile" aria-labelledby="support-profile-title">
          <div className="page-shell support-profile-inner"><div className="support-monogram" aria-hidden="true">PA</div><div><p className="support-overline">Este apoio tem nome e trajetória</p><h2 id="support-profile-title">Professor Auricélio</h2><p>Professor, historiador, pedagogo e ex-vereador de Itaitinga.</p></div><a className="support-profile-link" href="/#trajetoria">Conheça minha trajetória <ArrowUpRight aria-hidden="true" size={19} /></a></div>
        </section>

        <section className="vote-section" aria-labelledby="vote-title">
          <div className="page-shell vote-inner"><h2 id="vote-title">Dois votos.<br />Uma escolha consciente.</h2><div className="vote-copy"><p><strong>Ilo Neto 13999</strong> para estadual.<br /><strong>Tainah Marinho 4077</strong> para federal.</p><CandidateActions variant="footer" /><p className="disclaimer">Manifestação pessoal de apoio do Professor Auricélio. Informações eleitorais sujeitas à atualização conforme os registros oficiais.</p></div></div>
        </section>
        <CandidateActions variant="sticky" />
        <SiteFooter />
      </main>
    </>
  );
}

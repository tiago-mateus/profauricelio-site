import { ArrowUpRight } from "lucide-react";
import { CandidateActions } from "../components/CandidateActions";
import { SiteFooter, SiteHeader } from "../components/SiteShell";
import { candidates } from "../content";

const ballotLinkClass = "grid min-h-[104px] grid-cols-[auto_1fr_auto] items-baseline gap-5 border-b border-line px-[30px] py-6 hover:bg-sky max-lg:min-h-[116px] max-lg:grid-cols-1 max-lg:gap-0.5 max-lg:p-[18px]";

export function CandidatesPage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <main className="min-h-screen bg-[#f7f7f4] max-lg:[&_.site-footer]:!pb-[108px]" id="conteudo">
        <SiteHeader light />

        <section className="pt-[82px] max-lg:pt-[42px]" aria-labelledby="candidates-title">
          <div className="page-shell grid grid-cols-[1.18fr_.82fr] items-end gap-20 max-lg:grid-cols-1 max-lg:gap-6">
            <div className="min-w-0">
              <p className="mb-5 text-[13px] font-extrabold text-blue max-lg:mb-3.5 max-lg:text-[11px]">Itaitinga · Eleições 2026</p>
              <h1 className="m-0 font-display text-[clamp(54px,7vw,88px)] leading-[.96] font-normal tracking-[-.04em] text-balance max-lg:text-[clamp(42px,12vw,62px)] max-lg:leading-[.98] max-sm:text-[42px]" id="candidates-title">
                Minhas escolhas<br /><span className="text-blue italic">para o Ceará.</span>
              </h1>
            </div>
            <div className="min-w-0 pb-1.5">
              <p className="m-0 max-w-[520px] text-lg leading-[1.7] text-pretty text-ink-soft max-lg:text-base max-lg:leading-[1.6]">Sou Professor Auricélio. Depois de acompanhar trajetórias e ouvir nossa comunidade, escolhi quem quero ver representando Itaitinga e o Ceará.</p>
              <CandidateActions variant="hero" />
            </div>
          </div>

          <div className="page-shell mt-[62px] grid grid-cols-2 border-x border-t border-line max-lg:mt-[34px]" aria-label="Resumo dos candidatos">
            <a className={ballotLinkClass} href="#ilo-neto">
              <span className="text-xs font-extrabold">Estadual</span>
              <strong className="font-display text-[46px] leading-[normal] font-normal tracking-[-.03em] text-blue max-lg:text-[clamp(35px,11vw,50px)] max-lg:leading-none">13999</strong>
              <small className="text-xs font-extrabold max-lg:text-ink-soft">Ilo Neto</small>
            </a>
            <a className={`${ballotLinkClass} border-l border-line`} href="#tainah-marinho">
              <span className="text-xs font-extrabold">Federal</span>
              <strong className="font-display text-[46px] leading-[normal] font-normal tracking-[-.03em] text-blue max-lg:text-[clamp(35px,11vw,50px)] max-lg:leading-none">4077</strong>
              <small className="text-xs font-extrabold max-lg:text-ink-soft">Tainah Marinho</small>
            </a>
          </div>
        </section>

        <section aria-label="Candidatos apoiados">
          <div className="page-shell grid grid-cols-2 border-x border-line max-lg:grid-cols-1">
            {candidates.map((candidate, index) => {
              const isState = candidate.kind === "state";
              return (
                <article
                  className={`relative flex min-w-0 min-h-[580px] scroll-mt-20 flex-col overflow-hidden p-[42px] max-lg:min-h-[480px] max-lg:px-6 max-lg:py-7 ${index > 0 ? "border-l border-line max-lg:border-t max-lg:border-l-0" : ""} ${isState ? "bg-blue text-cream" : "bg-sky"}`}
                  id={candidate.anchor}
                  key={candidate.number}
                >
                  <div className="flex items-center justify-between gap-5 text-[11px] font-extrabold tracking-[.1em] uppercase">
                    <span>{candidate.office}</span>
                    <span className="rounded-full border border-current px-3 py-2">{candidate.party}</span>
                  </div>
                  <p className={`mt-[46px] mb-[18px] font-display text-[clamp(84px,10vw,130px)] leading-[.82] font-normal tracking-[-.04em] tabular-nums max-lg:mt-[34px] max-lg:mb-3.5 max-lg:text-[clamp(70px,22vw,104px)] ${isState ? "text-[#c7dddd]" : "text-blue"}`} aria-label={`Número ${candidate.number}`}>{candidate.number}</p>
                  <h2 className="m-0 font-display text-[clamp(38px,4.5vw,54px)] leading-none font-normal tracking-[-.035em] text-balance max-lg:text-[clamp(38px,11vw,50px)]">{candidate.name}</h2>
                  <p className="mt-3.5 max-w-[360px] text-[13px] leading-[1.5] font-extrabold">{candidate.signature}</p>
                  <div className="mt-auto border-t border-current pt-8 max-lg:pt-6">
                    <span className="mb-3 block text-[11px] font-extrabold tracking-[.1em] uppercase opacity-75">Por que apoio</span>
                    <p className="m-0 max-w-[460px] font-display text-[21px] leading-[1.45] text-pretty max-lg:text-[19px]">{candidate.reason}</p>
                    <a className="mt-[22px] flex min-h-[46px] w-full items-center justify-between border-t border-current pt-4 text-[13px] font-extrabold" href={candidate.href} target="_blank" rel="noreferrer">
                      Perfil oficial <ArrowUpRight aria-hidden="true" size={19} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-cream py-[68px] max-lg:py-[54px]" aria-labelledby="support-profile-title">
          <div className="page-shell grid grid-cols-[auto_1fr_auto] items-center gap-7 max-lg:grid-cols-[auto_1fr] max-lg:gap-[18px]">
            <div className="grid size-[76px] place-items-center rounded-full bg-ink font-display text-[21px] text-cream max-lg:size-[58px] max-lg:text-[17px]" aria-hidden="true">PA</div>
            <div>
              <p className="mb-2 text-xs font-extrabold text-blue">Este apoio tem nome e trajetória</p>
              <h2 className="m-0 font-display text-[34px] font-normal tracking-[-.03em] max-lg:text-[28px]" id="support-profile-title">Professor Auricélio</h2>
              <p className="mt-[7px] text-ink-soft max-lg:text-sm max-lg:leading-[1.55]">Professor, historiador, pedagogo e ex-vereador de Itaitinga.</p>
            </div>
            <a className="inline-flex min-h-12 items-center gap-3 rounded-full border border-ink px-[18px] text-[13px] font-extrabold hover:border-blue hover:bg-blue hover:text-cream max-lg:col-span-full max-lg:w-full max-lg:justify-between" href="/#trajetoria">
              Conheça minha trajetória <ArrowUpRight aria-hidden="true" size={19} />
            </a>
          </div>
        </section>

        <section className="bg-gold py-[82px] max-lg:py-[60px] max-lg:pb-[92px]" aria-labelledby="vote-title">
          <div className="page-shell grid grid-cols-[.8fr_1.2fr] items-start gap-[90px] max-lg:grid-cols-1 max-lg:gap-[26px]">
            <h2 className="m-0 font-display text-[clamp(42px,5vw,62px)] leading-[1.02] font-normal tracking-[-.04em] text-balance max-lg:text-[42px]" id="vote-title">Dois votos.<br />Uma escolha consciente.</h2>
            <div>
              <p className="mb-5 text-[22px] leading-[1.55] max-lg:text-xl"><strong>Ilo Neto 13999</strong> para estadual.<br /><strong>Tainah Marinho 4077</strong> para federal.</p>
              <CandidateActions variant="footer" />
              <p className="mt-[26px] max-w-[620px] text-xs leading-[1.55] text-ink/78">Manifestação pessoal de apoio do Professor Auricélio. Informações eleitorais sujeitas à atualização conforme os registros oficiais.</p>
            </div>
          </div>
        </section>

        <CandidateActions variant="sticky" />
        <SiteFooter />
      </main>
    </>
  );
}

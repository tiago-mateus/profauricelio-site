import { ArrowUpRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteShell';
import { ArticleFeature } from '../components/ArticleFeature';
import { mariaArticle } from '../articles';

const kickerClass =
  'mb-1 flex items-center gap-1 text-xs font-extrabold tracking-[.16em] text-blue uppercase max-lg:mb-[18px] max-lg:text-[10px] max-lg:tracking-[.1em]';
const displayHeadingClass =
  'm-0 font-display text-[clamp(42px,5vw,68px)] leading-[1.06] font-normal tracking-[-.04em] text-balance max-sm:text-[38px]';

export function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <main id="conteudo">
        <SiteHeader />
        <section
          className="hero relative min-h-[780px] overflow-hidden text-cream max-lg:min-h-0"
          aria-labelledby="hero-title"
        >
          <div className="page-shell relative z-1 grid min-h-[780px] grid-cols-[1.04fr_.96fr] items-end gap-[72px] py-16 pt-40 max-lg:min-h-0 max-lg:grid-cols-1 max-lg:gap-[30px] max-lg:py-[38px] max-lg:pt-[106px]">
            <div className="self-center pb-8 max-lg:pb-0">
              <p className={kickerClass.replace('text-blue', 'text-inherit')}>
                <span className="h-px w-[30px] bg-gold" /> Educação, comunidade e serviço público
              </p>
              <h1
                className="m-0 font-display text-[clamp(68px,8vw,96px)] leading-[.88] font-normal tracking-[-.04em] text-balance max-lg:text-[clamp(54px,15vw,76px)] max-lg:leading-[.9]"
                id="hero-title"
              >
                Professor
                <br />
                <em className="font-normal text-[#cae0df]">Auricélio</em>
              </h1>
              <p className="mt-[38px] max-w-[570px] text-[19px] leading-[1.7] text-white/82 max-lg:mt-6 max-lg:text-base max-lg:leading-[1.6]">
                Professor, historiador e pedagogo. Uma trajetória construída com presença, diálogo e
                compromisso com as pessoas de Itaitinga.
              </p>
              <div className="mt-[38px] flex items-center gap-7 max-lg:mt-[26px] max-sm:items-start max-sm:gap-5">
                <a
                  className="inline-flex min-h-[54px] items-center justify-center gap-[26px] rounded-full bg-gold px-6 text-sm font-extrabold text-[#112a34] transition-[transform,background] duration-200 hover:-translate-y-0.5 max-sm:min-h-12 max-sm:px-[18px]"
                  href="#trajetoria"
                >
                  Conheça a trajetória <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="inline-flex items-center border-b border-white/45 pb-[5px] text-sm font-extrabold [@media(pointer:coarse)]:min-h-11"
                  href="/meuscandidatos"
                >
                  Meus candidatos <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="relative w-[min(100%,500px)] justify-self-end max-lg:w-[min(100%,420px)] max-lg:justify-self-center">
              <div className="portrait-frame relative aspect-[.82] overflow-hidden rounded-[230px_230px_28px_28px] bg-sky shadow-[0_30px_70px_rgba(0,0,0,.24)] max-lg:aspect-[1.08] max-lg:rounded-[150px_150px_18px_18px]">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/professor-auricelio-480.webp 480w, /professor-auricelio-800.webp 800w, /professor-auricelio-1254.webp 1254w"
                    sizes="(max-width: 1023px) 88vw, 500px"
                  />
                  <img
                    className="h-full w-full object-cover object-[50%_46%] max-lg:object-[50%_39%]"
                    src="/professor-auricelio.webp"
                    alt="Professor Auricélio sorrindo em uma varanda"
                    width="1254"
                    height="1254"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
              <div
                className="absolute bottom-9 -left-11 flex size-[134px] rotate-[-4deg] flex-col items-center justify-center rounded-full border border-white/70 bg-[rgba(247,247,244,.96)] p-5 text-center leading-none text-ink shadow-[0_14px_34px_rgba(9,37,49,.22)] before:pointer-events-none before:absolute before:inset-[7px] before:rounded-[inherit] before:border before:border-[rgba(29,112,126,.58)] before:content-[''] max-lg:bottom-[18px] max-lg:left-1 max-lg:size-[100px] max-lg:p-[15px] max-lg:before:inset-[5px]"
                aria-label="Itaitinga, Ceará, minha terra"
              >
                <span className="relative text-[10px] font-extrabold tracking-[.14em] uppercase max-lg:text-[7px]">
                  Itaitinga
                </span>
                <strong className="relative my-[7px] font-display text-[34px] font-normal tracking-[.08em] text-blue max-lg:my-[5px] max-lg:text-[25px]">
                  CE
                </strong>
                <small className="relative w-[72px] border-t border-ink/32 pt-2 text-[7px] font-extrabold tracking-[.16em] uppercase max-lg:w-14 max-lg:pt-1.5 max-lg:text-[6px]">
                  Minha terra
                </small>
              </div>
            </div>
          </div>
        </section>

        <section className="page-shell home-articles" aria-labelledby="artigos-title" id="artigos">
          <div className="home-articles-heading">
            <h2 id="artigos-title">Artigos</h2>
            <a href="/artigos">Todos os artigos <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <ArticleFeature article={mariaArticle} heading="h3" />
        </section>

        <section
          className="py-[112px] pt-[126px] max-lg:py-[60px] max-lg:pt-[68px]"
          id="sobre"
          aria-labelledby="sobre-title"
        >
          <div className="page-shell  grid grid-cols-[.62fr_1.38fr] gap-10 max-lg:grid-cols-1 max-lg:gap-1">
            <p className={`${kickerClass}`}>Quem é Auricélio</p>
            <div>
              <h2 className={displayHeadingClass} id="sobre-title">
                A educação como caminho.
                <br />
                <span className="text-blue">A comunidade como propósito.</span>
              </h2>
              <div className="mt-12 grid grid-cols-2 gap-10 border-t border-line pt-[30px] max-lg:mt-[30px] max-lg:grid-cols-1 max-lg:gap-[22px] max-lg:pt-6">
                <p className="m-0 text-[17px] leading-[1.8] text-ink-soft">
                  Auricélio da Silva Nunes é professor efetivo da rede pública, historiador,
                  pedagogo e mestre em Ciências da Educação. Sua vida profissional é dedicada a
                  ensinar, ouvir e construir oportunidades.
                </p>
                <p className="m-0 text-[17px] leading-[1.8] text-ink-soft">
                  Em Itaitinga, levou essa mesma vocação para a vida pública. Foi vereador em dois
                  mandatos, sempre mantendo a educação e a proximidade com a população no centro da
                  sua atuação.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-[120px] max-lg:pb-[70px]" aria-label="Áreas de atuação">
          <div className="page-shell grid grid-cols-3 border border-line max-lg:grid-cols-1">
            <article className="flex min-h-[310px] flex-col justify-between border-r border-line bg-sky p-[34px] max-lg:min-h-[210px] max-lg:border-r-0 max-lg:border-b max-lg:p-7">
              <span className="font-display text-[13px] text-blue">01</span>
              <div>
                <h3 className="mb-3.5 font-display text-[31px] font-normal">Educação</h3>
                <p className="m-0 max-w-[290px] leading-[1.65] text-ink-soft">
                  Professor desde 2001, com uma vida dedicada ao conhecimento e à formação de
                  pessoas.
                </p>
              </div>
            </article>
            <article className="flex min-h-[310px] flex-col justify-between border-r border-line bg-white/18 p-[34px] max-lg:min-h-[210px] max-lg:border-r-0 max-lg:border-b max-lg:p-7">
              <span className="font-display text-[13px] text-blue">02</span>
              <div>
                <h3 className="mb-3.5 font-display text-[31px] font-normal">Comunidade</h3>
                <p className="m-0 max-w-[290px] leading-[1.65] text-ink-soft">
                  Escuta próxima, incentivo à leitura e participação na vida cotidiana de Itaitinga.
                </p>
              </div>
            </article>
            <article className="flex min-h-[310px] flex-col justify-between bg-white/18 p-[34px] max-lg:min-h-[210px] max-lg:p-7">
              <span className="font-display text-[13px] text-blue">03</span>
              <div>
                <h3 className="mb-3.5 font-display text-[31px] font-normal">Serviço público</h3>
                <p className="m-0 max-w-[290px] leading-[1.65] text-ink-soft">
                  Experiência política colocada a serviço do diálogo, da responsabilidade e do bem
                  comum.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          className="bg-ink py-[120px] text-cream max-lg:py-[68px]"
          id="trajetoria"
          aria-labelledby="trajetoria-title"
        >
          <div className="page-shell grid grid-cols-[.8fr_1.2fr] gap-[120px] max-lg:grid-cols-1 max-lg:gap-9">
            <div className="sticky top-10 self-start max-lg:static">
              <p className={`${kickerClass} text-[#b7d5d4]`}>Trajetória pública</p>
              <h2 className="m-0 max-w-[440px] font-display text-[clamp(42px,4.5vw,62px)] leading-[1.05] font-normal tracking-[-.045em]">
                Experiência que nasce da convivência.
              </h2>
              <p className="mt-[30px] max-w-[440px] leading-[1.75] text-white/64">
                Cargos públicos exercidos com respeito à confiança recebida nas urnas e vínculo
                permanente com a educação.
              </p>
            </div>
            <ol className="m-0 list-none border-t border-white/20 p-0">
              <li className="grid grid-cols-[148px_1fr] gap-[30px] border-b border-white/20 py-[34px] max-lg:grid-cols-[110px_1fr] max-sm:grid-cols-1 max-sm:gap-2.5">
                <span className="text-[13px] font-extrabold tracking-[.06em] text-[#b7d5d4]">
                  2001
                </span>
                <div>
                  <h3 className="-mt-1.5 mb-2.5 font-display text-[28px] font-normal">
                    Professor da rede pública
                  </h3>
                  <p className="m-0 leading-[1.65] text-white/62">
                    Início do vínculo efetivo com a educação municipal de Itaitinga.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[148px_1fr] gap-[30px] border-b border-white/20 py-[34px] max-lg:grid-cols-[110px_1fr] max-sm:grid-cols-1 max-sm:gap-2.5">
                <span className="text-[13px] font-extrabold tracking-[.06em] text-[#b7d5d4]">
                  2009 — 2012
                </span>
                <div>
                  <h3 className="-mt-1.5 mb-2.5 font-display text-[28px] font-normal">
                    Vereador de Itaitinga
                  </h3>
                  <p className="m-0 leading-[1.65] text-white/62">
                    Primeiro mandato no Legislativo Municipal, eleito em 2008.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[148px_1fr] gap-[30px] border-b border-white/20 py-[34px] max-lg:grid-cols-[110px_1fr] max-sm:grid-cols-1 max-sm:gap-2.5">
                <span className="text-[13px] font-extrabold tracking-[.06em] text-[#b7d5d4]">
                  2017 — 2020
                </span>
                <div>
                  <h3 className="-mt-1.5 mb-2.5 font-display text-[28px] font-normal">
                    Vereador de Itaitinga
                  </h3>
                  <p className="m-0 leading-[1.65] text-white/62">
                    Segundo mandato no Legislativo Municipal, eleito em 2016.
                  </p>
                </div>
              </li>
              <li className="timeline-now grid grid-cols-[148px_1fr] gap-[30px] border-b border-white/20 py-[34px] max-lg:grid-cols-[110px_1fr] max-sm:grid-cols-1 max-sm:gap-2.5">
                <span className="text-[13px] font-extrabold tracking-[.06em] text-[#b7d5d4]">
                  Hoje
                </span>
                <div>
                  <h3 className="-mt-1.5 mb-2.5 font-display text-[28px] font-normal">
                    Educação e participação cidadã
                  </h3>
                  <p className="m-0 leading-[1.65] text-white/62">
                    Segue próximo da comunidade, compartilhando ideias e acompanhando a vida da
                    cidade.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section
          className="bg-gold py-[clamp(72px,8vw,112px)] max-lg:py-[68px]"
          aria-labelledby="choices-title"
        >
          <div className="page-shell grid grid-cols-[minmax(0,1.1fr)_minmax(260px,.75fr)_auto] items-center gap-[clamp(32px,5vw,70px)] max-lg:grid-cols-1 max-lg:gap-6">
            <div>
              <p className={`${kickerClass} mb-6 text-ink`}>Eleições 2026</p>
              <h2 className={displayHeadingClass} id="choices-title">
                Escolhas feitas com responsabilidade.
              </h2>
            </div>
            <p className="m-0 leading-[1.7]">
              Conheça os candidatos que contam com o apoio do Professor Auricélio para representar
              Itaitinga e o Ceará.
            </p>
            <a
              className="inline-flex min-h-[52px] min-w-[210px] items-center justify-between gap-6 justify-self-stretch whitespace-nowrap rounded-full border border-ink bg-ink pr-[18px] pl-[22px] text-sm leading-none font-extrabold text-cream transition-[background,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-transparent hover:text-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cream max-lg:w-full"
              href="/meuscandidatos"
              aria-label="Ver os candidatos apoiados"
            >
              <span>Ver os candidatos</span>
              <ArrowUpRight className="shrink-0" aria-hidden="true" size={19} strokeWidth={2} />
            </a>
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}

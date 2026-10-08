import { BookOpen, ChevronRight, GraduationCap, Landmark, Mail, Scale, UserRound } from "lucide-react";

const links = [
  { label: "Leia meus artigos e pesquisas", href: "/artigos", icon: BookOpen },
  { label: "História de Itaitinga", href: "/historia-de-itaitinga", icon: Landmark },
  { label: "Educação em Debate", href: "/educacao-em-debate", icon: GraduationCap },
  { label: "Política sem Complicação", href: "/politica-sem-complicacao", icon: Scale },
  { label: "Conheça minha trajetória", href: "/#trajetoria", icon: UserRound },
  { label: "Entre em contato", href: "/contato", icon: Mail },
];

export function LinksPage() {
  return (
    <div className="links-page">
      <a className="skip-link" href="#links">Pular para os links</a>
      <main className="links-shell" aria-labelledby="links-title">
        <header className="links-profile">
          <img
            className="links-avatar"
            src="/perfil.jpg"
            alt="Professor Auricélio"
            width="112"
            height="112"
            fetchPriority="high"
            decoding="async"
          />
          <h1 id="links-title">Professor <em>Auricélio</em></h1>         
          <p className="links-subjects">História, Educação, Política e Cidadania.</p>
        </header>

        <nav id="links" className="links-list" aria-label="Links do Professor Auricélio">
          {links.map(({ label, href, icon: Icon }) => (
            <a className="links-item" href={href} key={label}>
              <Icon className="links-item-icon" size={21} strokeWidth={1.6} aria-hidden="true" />
              <span>{label}</span>
              <ChevronRight className="links-item-arrow" size={20} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <footer className="links-footer">
          <a href="/">Visite o site do Professor Auricélio</a>
          <p>Itaitinga, Ceará</p>
        </footer>
      </main>
    </div>
  );
}

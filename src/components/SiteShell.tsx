export function SiteHeader({ light = false }: { light?: boolean }) {
  return (
    <header className={`site-header${light ? " on-light" : ""}`}>
      <nav className="page-shell nav" aria-label="Navegação principal">
        <a className="brand" href="/" aria-label="Professor Auricélio — página inicial">
          <img className="brand-logo" src="/logo-profauricelio.png" alt="" width="454" height="139" decoding="async" />
        </a>
        <a className="mobile-home-link" href="/">← Início</a>
        <div className="nav-links">
          <a href="/#sobre">Sobre</a>
          <a href="/#trajetoria">Trajetória</a>
          <a className="nav-candidates" href="/meuscandidatos" aria-current={light ? "page" : undefined}>Meus candidatos</a>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-top">
          <div>
            <p className="footer-title">Professor Auricélio</p>
            <p className="footer-subtitle">Educação, comunidade e serviço público.</p>
          </div>
          <a className="instagram-link" href="https://www.instagram.com/profauricelio/" target="_blank" rel="noreferrer">
            @profauricelio <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>Itaitinga, Ceará</span>
          <span>© 2026 Professor Auricélio</span>
        </div>
      </div>
    </footer>
  );
}

import type { PortfolioUI } from "../portfolio";

export function SiteHeader({ ui }: { ui: PortfolioUI }) {
  return (
    <header className="site-header">
      <a
        className="signature"
        href="#inicio"
        aria-label={ui.t("Breno Redusino, início", "Breno Redusino, home")}
      >
        <span className="signature-mark" aria-hidden="true">
          BR
        </span>{" "}
        Breno Redusino
      </a>
      <nav
        className="site-nav"
        aria-label={ui.t("Menu principal", "Main navigation")}
      >
        <a href="#inicio" aria-current={ui.currentLink("#inicio")}>
          {ui.t("Início", "Home")}
        </a>
        <a href="#breno-about" aria-current={ui.currentLink("#breno-about")}>
          {ui.t("Sobre mim", "About me")}
        </a>
        <a href="#sentra" aria-current={ui.currentLink("#sentra")}>
          S.E.N.T.R.A.
        </a>
        <a
          href="#breno-project-list"
          aria-current={ui.currentLink("#breno-project-list")}
        >
          {ui.t("Projetos", "Projects")}
        </a>
      </nav>
      <div className="langs" role="group" aria-label="Idioma / Language">
        <button
          type="button"
          aria-label="Português"
          aria-pressed={ui.language === "pt"}
          onClick={() => ui.setLanguage("pt")}
        >
          PT
        </button>
        <button
          type="button"
          aria-label="English"
          aria-pressed={ui.language === "en"}
          onClick={() => ui.setLanguage("en")}
        >
          EN
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>Breno Redusino</span>
      <div>
        <a href="https://github.com/yBreno" target="_blank" rel="noopener">
          GitHub ↗
        </a>
        <a
          href="https://br.linkedin.com/in/ybreno"
          target="_blank"
          rel="noopener"
        >
          LinkedIn ↗
        </a>
      </div>
    </footer>
  );
}

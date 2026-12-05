import type { PortfolioUI } from "../portfolio";
import { navigation } from "../portfolio";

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
        <a href={navigation.about} aria-current={ui.currentLink(navigation.about)}>
          {ui.t("Sobre mim", "About me")}
        </a>
        <a href={navigation.technologies} aria-current={ui.currentLink(navigation.technologies)}>
          {ui.t("Tecnologias", "Tech")}
        </a>
        <a
          href={navigation.projects}
          aria-current={ui.currentLink(navigation.projects)}
        >
          {ui.t("Projetos", "Projects")}
        </a>
        <a href={navigation.credentials} aria-current={ui.currentLink(navigation.credentials)}>
          {ui.t("Certificações", "Credentials")}
        </a>
        <a href={navigation.contact} aria-current={ui.currentLink(navigation.contact)}>
          {ui.t("Contato", "Contact")}
        </a>
        {ui.isCase && <a href={navigation.case} aria-current="page">S.E.N.T.R.A.</a>}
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

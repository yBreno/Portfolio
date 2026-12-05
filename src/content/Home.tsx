import { ArrowDown, ArrowDownToLine, ArrowUpRight, Code2 } from "lucide-react";
import type { PortfolioUI } from "../portfolio";
import { SectionMark } from "./SectionMark";

export function Hero({ ui }: { ui: PortfolioUI }) {
  const resume = `${import.meta.env.BASE_URL}curriculo/breno-redusino-${ui.language}.pdf`;
  return (
    <section className="hero">
      <div className="hero-atmosphere" aria-hidden="true"><i /><i /><i /></div>
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="dot" aria-hidden="true"></span>
          <span>
            {ui.t(
              "DESENVOLVIMENTO BACK-END & FULL STACK",
              "BACKEND & FULL-STACK DEVELOPMENT",
            )}
          </span>
        </p>
        <h1>
          <span>{ui.t("Da oficina", "From the")}</span>
          <br />
          <em>{ui.t("para o código.", "workshop to code.")}</em>
        </h1>
        <p className="intro">
          {ui.t(
            "Sou Breno Redusino. Comecei na usinagem, trabalhei com metrologia e hoje construo software. Às vezes, tudo começa com um jogo ou uma ideia de interface que quero testar.",
            "I'm Breno Redusino. I started in machining, worked in metrology and now build software. Sometimes it all starts with a game or an interface idea I want to try.",
          )}
        </p>
        <div className="actions">
          <a className="solid" href="#breno-project-list">
            <span>{ui.t("Ver projetos", "View projects")}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="outline" href={resume} download>
            <ArrowDownToLine size={17} aria-hidden="true" />
            {ui.t("Baixar currículo", "Download résumé")}
          </a>
        </div>
      </div>
      <div className="hero-art" data-calibrated={ui.calibrated}>
        <div className="hero-instrument-header">
          <span><Code2 size={16} aria-hidden="true" /> oficina.ts</span>
          <span className="hero-instrument-light" aria-hidden="true" />
        </div>
        <button
          className="dial-control"
          type="button"
          aria-describedby="breno-dial-result"
          aria-label={ui.t("Calibrar mostrador", "Calibrate dial")}
          onClick={ui.calibrate}
        >
          <span className="dial" aria-hidden="true">
            <span className="dial-cross"></span>
            <span className="dial-ticks"></span>
            <span className="dial-ring ring-outer"></span>
            <span className="dial-ring ring-inner"></span>
            <span className="dial-ring ring-core"></span>
            <span className="dial-orbit orbit-outer"></span>
            <span className="dial-orbit orbit-inner"></span>
            <span className="dial-sweep"></span>
            <span className="dial-center"></span>
            <span className="dial-star star-one"></span>
            <span className="dial-star star-two"></span>
            <span className="dial-star star-three"></span>
          </span>
          <span className="dial-caption">
            <span>{ui.t("Calibrar mostrador", "Calibrate dial")}</span>
            <span aria-hidden="true">⊕</span>
          </span>
        </button>
        <span
          className="dial-result"
          id="breno-dial-result"
          role="status"
          aria-live="polite"
        >
          {ui.calibrated ? ui.t("Mostrador calibrado", "Dial calibrated") : ""}
        </span>
        <pre className="hero-code" aria-hidden="true"><code>
          <span>const</span>{" oficina = {\n"}
          {"  foco: "}<em>'back-end'</em>{",\n"}
          {"  explorando: "}<em>'interfaces'</em>{",\n"}
          {"  calibrado: "}<strong>{ui.calibrated ? "true" : "false"}</strong>{"\n}"}
        </code></pre>
      </div>
      <a href="#breno-about" className="hero-explore">
        <span><ArrowDown size={16} aria-hidden="true" /></span>
        {ui.t("Role para explorar", "Scroll to explore")}
      </a>
    </section>
  );
}

export function Profile({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="profile-section"
      id="breno-about"
      aria-labelledby="breno-about-title"
    >
      <div className="profile-copy" data-reveal="true">
        <h2 id="breno-about-title">
          <SectionMark name="profile" />
          <span>{ui.t("Prazer, sou o Breno", "Hey, I'm Breno")}</span>
          <em>.</em>
        </h2>
        <p>
          {ui.t(
            "Gosto de programar umas coisas ai, experimentar umas interfaces e logico, Steven Universo",
            "I like coding stuff, trying out interfaces, and of course, Steven Universe.",
          )}
        </p>
        <ol
          className="profile-route"
          aria-label={ui.t("Minha trajetória", "My background")}
        >
          <li>
            <strong>SENAI</strong>
            <span>{ui.t("Usinagem", "Machining")}</span>
          </li>
          <li>
            <strong>UNIPAC</strong>
            <span>{ui.t("Metrologia", "Metrology")}</span>
          </li>
          <li>
            <strong>UNIVEM</strong>
            <span>{ui.t("Computação", "Computer Science")}</span>
          </li>
        </ol>
      </div>
      <div
        className="profile-notes"
        data-reveal="true"
        data-chapter-active={ui.chosen.chapter}
      >
        <div
          className="chapter-controls"
          role="group"
          aria-label={ui.t(
            "Interesses e trajetória do Breno",
            "Breno’s interests and background",
          )}
        >
          <button
            type="button"
            data-chapter="me"
            aria-controls="breno-chapter-me"
            {...ui.choice("chapter", "me")}
          >
            {ui.t("Eu", "Me")}
          </button>
          <button
            type="button"
            data-chapter="games"
            aria-controls="breno-chapter-games"
            {...ui.choice("chapter", "games")}
          >
            {ui.t("Jogos", "Games")}
          </button>
          <button
            type="button"
            data-chapter="lab"
            aria-controls="breno-chapter-lab"
            {...ui.choice("chapter", "lab")}
          >
            Breno Lab
          </button>
        </div>
        <div className="chapter-stack">
          <article
            className="chapter-story"
            id="breno-chapter-me"
            data-chapter-detail="me"
            hidden={ui.shown("chapter") !== "me"}
          >
            <div>
              <h3>{ui.t("Curioso por natureza", "Curious by nature")}</h3>
              <p>
                {ui.t(
                  "Gosto de entender como as coisas funcionam e aprender fazendo. Na usinagem, isso passava por desenho técnico e inspeção de peças. Hoje aparece nos sistemas que construo, nas interfaces que testo e nos projetos que nascem dos jogos que curto.",
                  "I like understanding how things work and learning by doing. In machining, that meant technical drawings and inspecting parts. Today it shows up in the systems I build, the interfaces I test and the projects inspired by games I enjoy.",
                )}
              </p>
              <div className="favorite-show">
                <span className="favorite-gem" aria-hidden="true"></span>
                <div>
                  <span>{ui.t("Fora do código", "Away from the code")}</span>
                  <strong>Steven Universe</strong>
                </div>
              </div>
            </div>
            <span className="chapter-art art-shop" aria-hidden="true">
              <span></span>
            </span>
          </article>
          <article
            className="chapter-story games-story"
            id="breno-chapter-games"
            data-chapter-detail="games"
            hidden={ui.shown("chapter") !== "games"}
          >
            <h3>{ui.t("O que me molda até hoje", "What still shapes me")}</h3>
            <div
              className="game-explorer"
              data-explorer="game"
              {...ui.explorer("game")}
            >
              <div
                className="game-tiles"
                role="group"
                aria-label={ui.t("Jogos que eu curto", "Games I enjoy")}
              >
                <button
                  type="button"
                  className="game-tile game-minecraft"
                  data-choice="minecraft"
                  aria-controls="breno-game-minecraft"
                  {...ui.choice("game", "minecraft", true)}
                >
                  <span className="game-mark" aria-hidden="true"></span>
                  Minecraft
                </button>
                <button
                  type="button"
                  className="game-tile game-genshin"
                  data-choice="genshin"
                  aria-controls="breno-game-genshin"
                  {...ui.choice("game", "genshin", true)}
                >
                  <span className="game-mark" aria-hidden="true"></span>Genshin
                  Impact
                </button>
                <button
                  type="button"
                  className="game-tile game-valorant"
                  data-choice="valorant"
                  aria-controls="breno-game-valorant"
                  {...ui.choice("game", "valorant", true)}
                >
                  <span className="game-mark" aria-hidden="true"></span>Valorant
                </button>
                <button
                  type="button"
                  className="game-tile game-roblox"
                  data-choice="roblox"
                  aria-controls="breno-game-roblox"
                  {...ui.choice("game", "roblox", true)}
                >
                  <span className="game-mark" aria-hidden="true"></span>Roblox
                </button>
                <button
                  type="button"
                  className="game-tile game-lol"
                  data-choice="lol"
                  aria-controls="breno-game-lol"
                  {...ui.choice("game", "lol", true)}
                >
                  <span className="game-mark" aria-hidden="true"></span>LoL
                </button>
              </div>
              <div
                className="game-notes"
                data-explorer-notes="true"
                aria-live={ui.live("game")}
              >
                <p
                  id="breno-game-minecraft"
                  data-detail="minecraft"
                  hidden={ui.shown("game") !== "minecraft"}
                >
                  {ui.t(
                    "Construir, pensar, inventar... Foi aqui que eu aprendi, galera.",
                    "Building, thinking, making stuff up... This is where I learned it, folks.",
                  )}
                </p>
                <p
                  id="breno-game-genshin"
                  data-detail="genshin"
                  hidden={ui.shown("game") !== "genshin"}
                >
                  <span>
                    {ui.t(
                      "Um mundo pra explorar? Um parente perdido pra achar? Algo novo pra inventar? Tudo isso.",
                      "A world to explore? A lost sibling to find? Something new to make? All of it.",
                    )}
                  </span>
                  <br />
                  <span>
                    {ui.t(
                      "Foi daqui que saiu o IRMINSUL.",
                      "This is where IRMINSUL came from.",
                    )}
                  </span>
                </p>
                <p
                  id="breno-game-valorant"
                  data-detail="valorant"
                  hidden={ui.shown("game") !== "valorant"}
                >
                  {ui.t(
                    "Trabalho em equipe, competição e aquela vontade de acompanhar tudo. Daqui saiu o Tactic Eye.",
                    "Teamwork, competition, and wanting to keep up with it all. That’s where Tactic Eye came from.",
                  )}
                </p>
                <p
                  id="breno-game-roblox"
                  data-detail="roblox"
                  hidden={ui.shown("game") !== "roblox"}
                >
                  {ui.t(
                    "Criar, criar, criar e inovar. E aquela sensação de estar numa comunidade que parece de casa.",
                    "Create, create, create, and try something new. And that feeling of being in a community that feels like home.",
                  )}
                </p>
                <p
                  id="breno-game-lol"
                  data-detail="lol"
                  hidden={ui.shown("game") !== "lol"}
                >
                  {ui.t(
                    "aqui eu so passo raiva mesmo.",
                    "this one just makes me rage.",
                  )}
                </p>
              </div>
            </div>
          </article>
          <article
            className="chapter-story"
            id="breno-chapter-lab"
            data-chapter-detail="lab"
            hidden={ui.shown("chapter") !== "lab"}
          >
            <div>
              <h3>
                {ui.t("Meu canto de experimentar", "My space to experiment")}
              </h3>
              <p>
                {ui.t(
                  "Criei o Breno Lab pra testar ideias pequenas de interface e experimentar conceitos de web. É meu canto pra mexer nos detalhes e ver o que funciona na prática.",
                  "I made Breno Lab to try small interface ideas and play with web concepts. It’s my corner to tinker with the details and see what actually works.",
                )}
              </p>
              <div className="chapter-links">
                <a
                  href="https://github.com/yBreno/Portfolio/blob/c229348c8eceb91fa040287e6bf0e04bdc0f033f/pages/lab.html"
                  target="_blank"
                  rel="noopener"
                >
                  Breno Lab ↗
                </a>
              </div>
            </div>
            <span className="chapter-art art-lab" aria-hidden="true">
              <span></span>
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Contact({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="contact-section"
      aria-labelledby="breno-contact-title"
      data-reveal="true"
      id="contato"
    >
      <div className="contact-copy">
        <h2 id="breno-contact-title">
          <SectionMark name="contact" />
          {ui.t("Entre em contato", "Get in touch")}
        </h2>
        <p>
          {ui.t(
            "Quer conversar sobre uma vaga, um projeto ou só trocar ideia sobre código? Me chama no WhatsApp.",
            "Want to talk about a role, a project, or just chat about code? Message me on WhatsApp.",
          )}
        </p>
      </div>
      <div className="contact-actions">
        <a
          className="solid"
          href="https://wa.me/5514997493687"
          target="_blank"
          rel="noopener"
        >
          WhatsApp <span aria-hidden="true">↗</span>
        </a>
        <a className="outline" href="mailto:brenoredusino0@gmail.com">
          brenoredusino0@gmail.com
        </a>
        <a
          className="outline"
          href="https://br.linkedin.com/in/ybreno"
          target="_blank"
          rel="noopener"
        >
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a
          className="outline"
          href="https://github.com/yBreno"
          target="_blank"
          rel="noopener"
        >
          <span>{ui.t("Ver GitHub", "View GitHub")}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

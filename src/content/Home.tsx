import type { PortfolioUI } from "../portfolio";
import { SectionMark } from "./SectionMark";

export function Hero({ ui }: { ui: PortfolioUI }) {
  return (
    <section className="hero">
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
          <a className="solid" href="#sentra">
            <span>{ui.t("Explorar S.E.N.T.R.A.", "Explore S.E.N.T.R.A.")}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="outline" href="#breno-about">
            {ui.t("Sobre mim", "About me")}
          </a>
        </div>
      </div>
      <div className="hero-art" data-calibrated={ui.calibrated}>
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
      </div>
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

export function Featured({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="featured"
      data-reveal="true"
      aria-label={ui.t("Projeto em destaque", "Featured project")}
    >
      <div className="featured-text">
        <p className="eyebrow">{ui.t("CASE EM DESTAQUE", "FEATURED CASE")}</p>
        <h2>S.E.N.T.R.A.</h2>
        <p>
          {ui.t(
            "Como nossa equipe conectou inventário urbano, mapas operacionais e recomendações de manutenção.",
            "How our team connected urban inventory, operational maps and maintenance recommendations.",
          )}
        </p>
      </div>
      <div className="feature-aside">
        <span className="tech-tag">.NET 10</span>
        <span className="tech-tag">React</span>
        <span className="tech-tag">Leaflet</span>
        <a className="text-button" href="#sentra">
          <span>{ui.t("Ver estudo de caso", "Read the case study")}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export function Projects({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="project-section"
      id="breno-project-list"
      aria-labelledby="breno-project-title"
    >
      <div className="catalog-heading" data-reveal="true">
        <h2 id="breno-project-title">
          <SectionMark name="projects" />
          {ui.t("O que eu construí", "What I’ve built")}
        </h2>
        <span>{ui.t("12 projetos", "12 projects")}</span>
      </div>
      <article
        className="catalog-lead"
        data-project="S.E.N.T.R.A"
        data-reveal="true"
      >
        <div className="catalog-lead-copy">
          <h3>S.E.N.T.R.A.</h3>
          <p>
            {ui.t(
              "Sistema de monitoramento urbano feito em equipe. Conecta inventário, mapas operacionais e análise de risco com regras explicáveis.",
              "A team-built urban monitoring system that connects inventory, operational maps and risk analysis based on explainable rules.",
            )}
          </p>
          <small>.NET 10 / React / Leaflet / SQL Server / Azure</small>
        </div>
        <div className="catalog-actions">
          <a className="text-button" href="#sentra">
            <span>{ui.t("Estudo de caso", "Case study")}</span>{" "}
            <span aria-hidden="true">→</span>
          </a>
          <a
            className="project-source"
            href="https://github.com/yBreno/S.E.N.T.R.A"
            target="_blank"
            rel="noopener"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
      <div className="project-grid">
        <article
          className="project-card card-irminsul"
          data-project="Irminsul"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>IRMINSUL</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/Irminsul"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("IRMINSUL no GitHub", "IRMINSUL on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "De Genshin Impact a uma API própria para dados de personagens.",
              "From Genshin Impact to a custom API for character data.",
            )}
          </p>
          <small>C# / ASP.NET Core / EF Core / SQL Server</small>
          <details>
            <summary>
              <span>{ui.t("Ver bastidores", "Behind the project")}</span>
              <span aria-hidden="true">+</span>
            </summary>
            <div className="project-detail">
              <p>
                {ui.t(
                  "Os dados chegam de uma API externa, passam pela validação e ficam disponíveis para consulta no SQL Server.",
                  "Data comes from an external API, goes through validation, and becomes available to query in SQL Server.",
                )}
              </p>
            </div>
          </details>
        </article>
        <article
          className="project-card card-gameboxd"
          data-project="GameBoxd"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>GameBoxd</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/GameBoxd"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("GameBoxd no GitHub", "GameBoxd on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Catálogo de jogos com avaliações, capas da RAWG e estatísticas pessoais.",
              "A game catalog with reviews, RAWG cover art and personal stats.",
            )}
          </p>
          <small>Python / Flask / SQLite / RAWG API</small>
          <details>
            <summary>
              <span>{ui.t("Ver bastidores", "Behind the project")}</span>
              <span aria-hidden="true">+</span>
            </summary>
            <div className="project-detail">
              <p>
                {ui.t(
                  "Fiz o projeto em dupla. A ideia era catalogar jogos do jeito que a gente cataloga filmes, com notas, comentários e um histórico pessoal.",
                  "I built it with a partner. The idea was to catalog games the way people catalog movies, with ratings, comments and a personal history.",
                )}
              </p>
            </div>
          </details>
        </article>
        <article
          className="project-card card-dattebayo"
          data-project="dattebayo"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>Dattebayo</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/dattebayo"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("Dattebayo no GitHub", "Dattebayo on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "API de Naruto criada como trabalho final da disciplina de back-end.",
              "A Naruto API built as the final project for a backend course.",
            )}
          </p>
          <small>Node.js / Express / MongoDB / Mongoose / Swagger</small>
          <details>
            <summary>
              <span>{ui.t("Ver bastidores", "Behind the project")}</span>
              <span aria-hidden="true">+</span>
            </summary>
            <div className="project-detail">
              <p>
                {ui.t(
                  "O catálogo mantém os vínculos entre vilas, clãs e ninjas. Ele importa dados externos e tem 20 endpoints documentados para testar no Swagger.",
                  "The catalog preserves links between villages, clans and ninjas. It imports external data and provides 20 documented endpoints to try in Swagger.",
                )}
              </p>
            </div>
          </details>
        </article>
        <article
          className="project-card card-allcount"
          data-project="All-Count"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>All Count</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/All-Count"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("All Count no GitHub", "All Count on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Um jogo de matemática criado para alunos da APAE.",
              "A math game created for APAE students.",
            )}
          </p>
          <small>Godot Engine</small>
          <details>
            <summary>
              <span>{ui.t("Ver bastidores", "Behind the project")}</span>
              <span aria-hidden="true">+</span>
            </summary>
            <div className="project-detail">
              <p>
                {ui.t(
                  "As atividades de contagem e memória usam peças grandes, cores contrastantes e apoio por voz para facilitar o uso.",
                  "The counting and memory activities use large controls, contrasting colors and voice support to make the game easier to use.",
                )}
              </p>
            </div>
          </details>
        </article>
      </div>
      <div className="catalog-grid">
        <article
          className="catalog-item"
          data-project="Tactic-Eye"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>Tactic Eye</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/Tactic-Eye"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("Tactic Eye no GitHub", "Tactic Eye on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Coleta e organiza notícias e campeonatos do cenário competitivo de Valorant.",
              "Collects and organizes news and tournaments from competitive Valorant.",
            )}
          </p>
          <small>Python / Flask / Beautiful Soup / SQLite</small>
        </article>
        <article
          className="catalog-item"
          data-project="DataVerse"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>DataVerse</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/DataVerse"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("DataVerse no GitHub", "DataVerse on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Estruturas de dados na faculdade são um bicho-papão pra muita gente. Fiz o DataVerse pra aprender mexendo em listas e árvores e testar o que entendi com quizzes.",
              "Data structures can be intimidating in college. I built DataVerse to learn by playing with lists and trees and check what I understood with quizzes.",
            )}
          </p>
          <small>JavaScript / Firebase Firestore / localStorage</small>
        </article>
        <article
          className="catalog-item"
          data-project="Tree Connect"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>Tree Connect</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/Portfolio/blob/c229348c8eceb91fa040287e6bf0e04bdc0f033f/index.html#L152-L160"
              target="_blank"
              rel="noopener"
            >
              <span>{ui.t("Registro no GitHub", "GitHub reference")}</span> ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Protótipo de hackathon registrado no portfólio anterior.",
              "A hackathon prototype listed in the previous portfolio.",
            )}
          </p>
          <small>
            {ui.t("Tecnologias a confirmar", "Technology stack to confirm")}
          </small>
        </article>
        <article
          className="catalog-item"
          data-project="Pearson_Hardman"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>Pearson Hardman</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/Pearson_Hardman"
              target="_blank"
              rel="noopener"
              aria-label={ui.t(
                "Pearson Hardman no GitHub",
                "Pearson Hardman on GitHub",
              )}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Site responsivo para um escritório fictício de advocacia, com FAQ interativo e blog.",
              "A responsive site for a fictional law firm, with an interactive FAQ and a blog.",
            )}
          </p>
          <small>HTML / CSS / JavaScript</small>
        </article>
        <article
          className="catalog-item"
          data-project="NOCTRA"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>NOCTRA</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/NOCTRA"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("NOCTRA no GitHub", "NOCTRA on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Landing page de uma loja gamer com vitrine responsiva e interações nos produtos.",
              "A gaming store landing page with a responsive product showcase and interactions.",
            )}
          </p>
          <small>HTML / CSS / Bootstrap 5 / JavaScript</small>
        </article>
        <article
          className="catalog-item"
          data-project="Focus-Flow"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>Focus Flow</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/Focus-Flow"
              target="_blank"
              rel="noopener"
              aria-label={ui.t("Focus Flow no GitHub", "Focus Flow on GitHub")}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Projeto acadêmico para aprender Tailwind na prática, com carrossel de álbuns e uma interface inspirada em streaming de música.",
              "A course project for learning Tailwind in practice, with an album carousel and a music streaming-inspired interface.",
            )}
          </p>
          <small>HTML / Tailwind CSS / JavaScript</small>
        </article>
        <article
          className="catalog-item"
          data-project="Omy-newface"
          data-reveal="true"
        >
          <div className="project-head">
            <h3>OMY Newface</h3>
            <a
              className="project-source"
              href="https://github.com/yBreno/Omy-newface"
              target="_blank"
              rel="noopener"
              aria-label={ui.t(
                "OMY Newface no GitHub",
                "OMY Newface on GitHub",
              )}
            >
              GitHub ↗
            </a>
          </div>
          <p>
            {ui.t(
              "Reformulação visual desenvolvida em aula, com catálogo de produtos, carrossel, FAQ e contato.",
              "A visual redesign built in class, with a product catalog, carousel, FAQ and contact form.",
            )}
          </p>
          <small>HTML / CSS / Bootstrap 5</small>
        </article>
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

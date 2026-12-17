import { ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Gamepad2, Radar } from "lucide-react";
import type { PortfolioUI } from "../portfolio";
import { TechnologyIcons } from "./TechnologyIcons";
import type { Technology } from "./TechnologyIcons";
import sentraCover from "../assets/projects/sentra.webp";
import irminsulCover from "../assets/projects/irminsul.webp";
import gameboxdCover from "../assets/projects/gameboxd.webp";
import dattebayoCover from "../assets/projects/dattebayo.webp";
import allCountCover from "../assets/projects/all-count.webp";

const projects = [
  {
    id: "irminsul", name: "Irminsul", repo: "Irminsul", cover: irminsulCover, icon: Code2,
    kind: ["API REST", "REST API"],
    image: ["Conceito da enciclopédia Irminsul com a lista de personagens de Teyvat e a ficha da Nahida", "Irminsul encyclopedia concept with the Teyvat character list and Nahida’s profile"],
    text: ["Uma API de Genshin Impact que importa, valida e organiza dados de personagens. Estruturei o back-end com Clean Architecture.", "A Genshin Impact API that imports, validates and organizes character data. I structured the backend using Clean Architecture."],
    tools: ["csharp", "aspnet", "efcore", "sqlserver", "swagger"],
  },
  {
    id: "gameboxd", name: "GameBoxd", repo: "GameBoxd", cover: gameboxdCover, icon: Gamepad2,
    kind: ["Aplicação web", "Web application"],
    image: ["Painel do GameBoxd com atividade recente, avaliações e a página de Genshin Impact", "GameBoxd dashboard with recent activity, ratings and the Genshin Impact page"],
    text: ["Um catálogo pra registrar o que você jogou, avaliar e acompanhar suas estatísticas. Feito em dupla, com capas e dados da RAWG.", "A catalog for logging what you play, rating games and following your stats. Built as a pair with cover art and data from RAWG."],
    tools: ["python", "flask", "sqlite"],
  },
  {
    id: "dattebayo", name: "Dattebayo", repo: "dattebayo", cover: dattebayoCover, icon: Code2,
    kind: ["API REST", "REST API"],
    image: ["Documentação Swagger da API Dattébayo com rotas de ninjas e um exemplo de resposta para Naruto", "Dattébayo Swagger documentation showing ninja endpoints and a sample response for Naruto"],
    text: ["Uma API de Naruto que conecta vilas, clãs e ninjas. Os 20 endpoints podem ser explorados na documentação interativa via Swagger.", "A Naruto API connecting villages, clans and ninja. All 20 endpoints can be explored in the interactive Swagger docs."],
    tools: ["nodejs", "express", "mongo", "mongoose", "swagger"],
  },
  {
    id: "all-count", name: "All Count", repo: "All-Count", cover: allCountCover, icon: Gamepad2,
    kind: ["Jogo educativo", "Educational game"],
    image: ["Telas do All Count com uma cesta de maçãs para contar e um desafio de reconhecer frutas", "All Count screens with an apple-counting activity and a fruit identification challenge"],
    text: ["Jogo de matemática feito para alunos da APAE. Atividades de contagem e memória com botões grandes, contraste e apoio por voz.", "A math game made for APAE students. Counting and memory activities use large buttons, contrast and voice support."],
    tools: ["godot"],
  },
] as const satisfies readonly {
  id: string; name: string; repo: string; cover: string; icon: typeof Code2;
  kind: readonly [string, string]; image: readonly [string, string];
  text: readonly [string, string]; tools: readonly Technology[];
}[];

export function Projects({ ui }: { ui: PortfolioUI }) {
  return (
    <section className="work-section home-shell" id="breno-project-list" aria-labelledby="work-title">
      <header className="home-section-heading" data-reveal>
        <div>
          <p className="home-kicker"><Code2 size={15} /> {ui.t("Projetos em destaque", "Selected work")}</p>
          <h2 id="work-title">{ui.t("O que eu construí.", "What I built.")}</h2>
        </div>
        <p>{ui.t("Cinco projetos, de um sistema de manutenção urbana a um jogo de matemática.", "Five projects, from an urban maintenance system to a math game.")}</p>
      </header>
      <article className="work-feature" data-reveal>
        <a href="#sentra" className="work-visual" aria-label={ui.t("Abrir case S.E.N.T.R.A.", "Open the S.E.N.T.R.A. case study")}>
          <img src={sentraCover} width="1672" height="941" loading="lazy" decoding="async" alt={ui.t("Central de operações do S.E.N.T.R.A. com mapa, alertas e inventário de equipamentos", "S.E.N.T.R.A. operations dashboard with a map, alerts and an equipment inventory")} />
          <span className="work-visual-arrow" aria-hidden="true"><ArrowUpRight size={23} /></span>
        </a>
        <div className="work-copy">
          <p className="work-kind"><Radar size={16} /> {ui.t("Case principal", "Featured case")}</p>
          <h3>S.E.N.T.R.A.</h3>
          <p>{ui.t("Nossa equipe ligou inventário urbano, mapas e análise de risco pra transformar falhas de radar em manutenção planejada.", "Our team connected urban inventory, maps and risk analysis to turn radar faults into planned maintenance.")}</p>
          <TechnologyIcons items={["aspnet", "react", "sqlserver", "azure", "jwt"]} />
          <div className="work-actions">
            <a className="solid sentra-cta" href="#sentra" aria-label={ui.t("CLICA AQUI! Abrir case S.E.N.T.R.A.", "CLICK HERE! Open S.E.N.T.R.A. case study")}>{ui.t("CLICA AQUI!", "CLICK HERE!")} <ArrowRight size={16} /></a>
            <a className="work-repo" href="https://github.com/yBreno/S.E.N.T.R.A" target="_blank" rel="noopener">GitHub <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </article>
      <div className="work-grid">
        {projects.map(({ id, name, repo, cover, icon: Icon, kind, image, text, tools }) => (
          <article className="work-card" key={id} data-project={id} data-reveal>
            <a href={`https://github.com/yBreno/${repo}`} className="work-visual" target="_blank" rel="noopener" aria-label={`${name} · GitHub`}>
              <img src={cover} width="1672" height="941" alt={ui.t(image[0], image[1])} loading="lazy" decoding="async" />
              <span className="work-visual-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>
            </a>
            <div className="work-copy">
              <p className="work-kind"><Icon size={15} /> {ui.t(kind[0], kind[1])}</p>
              <h3>{name}</h3>
              <p>{ui.t(text[0], text[1])}</p>
              <TechnologyIcons items={tools} />
            </div>
          </article>
        ))}
      </div>
      <a className="work-more" href="https://github.com/yBreno?tab=repositories" target="_blank" rel="noopener">
        {ui.t("Outros projetos no GitHub", "More projects on GitHub")} <ArrowDownRight size={17} />
      </a>
    </section>
  );
}

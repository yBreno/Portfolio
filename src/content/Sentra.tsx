import type { PortfolioUI } from "../portfolio";
import { SectionMark } from "./SectionMark";

export function CaseIntro({ ui }: { ui: PortfolioUI }) {
  return (
    <>
      <section className="case-intro">
        <a className="back text-button" href="#inicio">
          <span aria-hidden="true">←</span>
          <span>{ui.t("Voltar ao início", "Back to home")}</span>
        </a>
        <div className="case-hero-grid">
          <div>
            <p className="eyebrow">
              DSIN CODER CHALLENGE 2026 · F.O.G.O. / PROMETHEUS
            </p>
            <h1>
              S.E.N.T.R.A<span>.</span>
            </h1>
            <p className="case-full-name">
              {ui.t(
                "Sistema Estratégico de Navegação, Tráfego e Resposta Ativa",
                "Smart Environment Network for Tracking, Response & Analytics",
              )}
            </p>
            <p className="intro">
              {ui.t(
                "Uma plataforma para a central acompanhar a infraestrutura da cidade, entender onde o risco cresce e organizar a manutenção.",
                "A platform that helps an operations center monitor city infrastructure, see where risk is rising and plan maintenance.",
              )}
            </p>
            <div className="actions">
              <a
                className="outline"
                href="https://github.com/yBreno/S.E.N.T.R.A"
                target="_blank"
                rel="noopener"
              >
                <span>{ui.t("Ver repositório", "View repository")}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a className="text-button" href="#breno-case-contribution">
                <span>{ui.t("Minha contribuição", "My contribution")}</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="case-hero-art" aria-hidden="true">
            <span className="case-grid-cross"></span>
            <span className="case-radar-ring"></span>
            <span className="case-radar-signal"></span>
            <span className="case-radar-pin pin-one"></span>
            <span className="case-radar-pin pin-two"></span>
            <span className="case-radar-pin pin-three"></span>
          </div>
        </div>
      </section>
      <nav
        className="case-index"
        aria-label={ui.t("Seções do case", "Case study sections")}
      >
        <a
          href="#breno-case-problem"
          aria-current={ui.currentLink("#breno-case-problem")}
        >
          {ui.t("O desafio", "The challenge")}
        </a>
        <a
          href="#breno-case-modules"
          aria-current={ui.currentLink("#breno-case-modules")}
        >
          {ui.t("Módulos", "Modules")}
        </a>
        <a
          href="#breno-case-architecture"
          aria-current={ui.currentLink("#breno-case-architecture")}
        >
          {ui.t("Arquitetura", "Architecture")}
        </a>
        <a
          href="#breno-case-delivery"
          aria-current={ui.currentLink("#breno-case-delivery")}
        >
          {ui.t("Qualidade e entrega", "Quality and delivery")}
        </a>
        <a
          href="#breno-case-contribution"
          aria-current={ui.currentLink("#breno-case-contribution")}
        >
          {ui.t("Minha parte", "My role")}
        </a>
      </nav>
    </>
  );
}

export function CaseOverview({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="case-section case-problem"
      id="breno-case-problem"
      data-reveal="true"
    >
      <div>
        <h2>
          <SectionMark name="challenge" />
          {ui.t("O desafio", "The challenge")}
        </h2>
        <p className="case-paragraph">
          {ui.t(
            "A central precisava enxergar equipamentos, agentes e manutenções no mesmo lugar. A equipe tinha de transformar esse inventário em informação útil para o operador, da consulta no mapa à priorização de uma intervenção.",
            "The operations center needed one place to see equipment, agents and maintenance. The team had to turn that inventory into something operators could use, from checking a map to prioritizing an intervention.",
          )}
        </p>
      </div>
      <div className="problem-answer">
        <h3>{ui.t("O que a equipe entregou", "What the team delivered")}</h3>
        <p className="case-paragraph">
          {ui.t(
            "Uma aplicação web responsiva que liga o cadastro e o histórico dos equipamentos à operação diária e a recomendações de manutenção preventiva.",
            "A responsive web app connecting equipment records and history to daily operations and preventive maintenance recommendations.",
          )}
        </p>
        <a
          className="case-link"
          href="https://pt.linkedin.com/posts/ybreno_desenvolvimentodesoftware-programa%C3%A7%C3%A3o-dotnet-activity-7530719284726030336-Qybb"
          target="_blank"
          rel="noopener"
        >
          <span>
            {ui.t(
              "5º lugar · meu relato do desafio",
              "5th place · my account of the challenge",
            )}
          </span>{" "}
          ↗
        </a>
      </div>
    </section>
  );
}

export function CaseModules({ ui }: { ui: PortfolioUI }) {
  return (
    <section className="module-section" id="breno-case-modules">
      <h2>
        <SectionMark name="modules" />
        {ui.t("Como o sistema funciona", "How the system works")}
      </h2>
      <div className="module-layout">
        <div
          className="module-map"
          role="group"
          aria-label={ui.t("Módulos do S.E.N.T.R.A.", "S.E.N.T.R.A. modules")}
          data-module-active={ui.chosen.module}
        >
          <button
            className="module-node"
            type="button"
            data-module="inventory"
            aria-controls="breno-module-inventory"
            {...ui.choice("module", "inventory")}
          >
            <span className="node-dot" aria-hidden="true"></span>
            <span>{ui.t("Inventário Inteligente", "Smart Inventory")}</span>
          </button>
          <button
            className="module-node"
            type="button"
            data-module="operations"
            aria-controls="breno-module-operations"
            {...ui.choice("module", "operations")}
          >
            <span className="node-dot" aria-hidden="true"></span>
            <span>{ui.t("Central de Operações", "Operations Center")}</span>
          </button>
          <button
            className="module-node"
            type="button"
            data-module="predictive"
            aria-controls="breno-module-predictive"
            {...ui.choice("module", "predictive")}
          >
            <span className="node-dot" aria-hidden="true"></span>
            <span>{ui.t("Cidade Preditiva", "Predictive City")}</span>
          </button>
        </div>
        <div className="module-details" aria-live="polite">
          <article
            data-module-detail="inventory"
            id="breno-module-inventory"
            hidden={ui.shown("module") !== "inventory"}
          >
            <h3>{ui.t("Inventário Inteligente", "Smart Inventory")}</h3>
            <p>
              {ui.t(
                "Cadastro e consulta de equipamentos e agentes com endereço, GPS e estado operacional. Os formulários se adaptam ao tipo de equipamento.",
                "Register and look up equipment and agents by address, GPS and operational status. Forms adapt to each equipment type.",
              )}
            </p>
            <ul className="case-list">
              <li>
                {ui.t(
                  "Câmeras, radares, sensores, veículos e outros tipos com dados específicos.",
                  "Cameras, radars, sensors, vehicles and other types with their own fields.",
                )}
              </li>
              <li>
                {ui.t(
                  "Vínculo de equipamentos móveis com agentes e histórico de manutenções.",
                  "Links between mobile equipment and field agents, plus maintenance history.",
                )}
              </li>
            </ul>
          </article>
          <article
            data-module-detail="operations"
            id="breno-module-operations"
            hidden={ui.shown("module") !== "operations"}
          >
            <h3>{ui.t("Central de Operações", "Operations Center")}</h3>
            <p>
              {ui.t(
                "Indicadores e alertas operacionais ficam ao lado do mapa. O operador pode filtrar por região, disponibilidade, tipo e situação do equipamento.",
                "Operational indicators and alerts sit next to the map. Operators can filter by region, availability, equipment type and status.",
              )}
            </p>
            <ul className="case-list">
              <li>
                {ui.t(
                  "Marcadores por tipo e situação, com detalhes de equipamentos e agentes no mapa.",
                  "Type and status markers with equipment and agent details on the map.",
                )}
              </li>
              <li>
                {ui.t(
                  "Camadas de calor para ocorrências, falhas e riscos, com zoom e interação por toque.",
                  "Heat layers for incidents, failures and risks, with zoom and touch interaction.",
                )}
              </li>
            </ul>
          </article>
          <article
            data-module-detail="predictive"
            id="breno-module-predictive"
            hidden={ui.shown("module") !== "predictive"}
          >
            <h3>{ui.t("Cidade Preditiva", "Predictive City")}</h3>
            <p>
              {ui.t(
                "Combina histórico de falhas, anomalias e fatores operacionais num índice relativo de prioridade. A interface mostra os motivos de cada análise.",
                "It combines failure history, anomalies and operational factors in a relative priority score. The interface shows the reasons behind each analysis.",
              )}
            </p>
            <ul className="case-list">
              <li>
                {ui.t(
                  "Análises por equipamento e região, com aviso para dados insuficientes.",
                  "Equipment and regional analysis, with flags for insufficient data.",
                )}
              </li>
              <li>
                {ui.t(
                  "Estimativa descritiva de tempo médio entre falhas e recomendações que podem virar manutenção planejada.",
                  "Descriptive mean time between failures and recommendations that can become planned maintenance.",
                )}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function CaseScenario({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="case-section scenario-section"
      aria-labelledby="breno-scenario-title"
      data-reveal="true"
    >
      <div className="case-section-heading">
        <h2 id="breno-scenario-title">
          <SectionMark name="scenario" />
          {ui.t(
            "De um radar com falhas a uma ordem",
            "From a faulty radar to a work order",
          )}
        </h2>
        <p className="case-paragraph">
          {ui.t(
            "Acompanhe como uma falha recorrente em um radar pode levar a uma ordem de manutenção.",
            "See how a recurring fault in a speed camera can lead to a maintenance order.",
          )}
        </p>
      </div>
      <div
        className="scenario-explorer"
        data-explorer="scenario"
        {...ui.explorer("scenario")}
      >
        <div
          className="scenario-route"
          role="group"
          aria-label={ui.t("Etapas da recomendação", "Recommendation steps")}
        >
          <button
            className="scenario-step"
            type="button"
            data-choice="signal"
            aria-controls="breno-signal"
            {...ui.choice("scenario", "signal", true)}
          >
            <span className="scenario-dot" aria-hidden="true"></span>
            <span>{ui.t("Histórico", "History")}</span>
          </button>
          <button
            className="scenario-step"
            type="button"
            data-choice="analysis"
            aria-controls="breno-analysis"
            {...ui.choice("scenario", "analysis", true)}
          >
            <span className="scenario-dot" aria-hidden="true"></span>
            <span>{ui.t("Análise", "Analysis")}</span>
          </button>
          <button
            className="scenario-step"
            type="button"
            data-choice="recommendation"
            aria-controls="breno-recommendation"
            {...ui.choice("scenario", "recommendation", true)}
          >
            <span className="scenario-dot" aria-hidden="true"></span>
            <span>{ui.t("Recomendação", "Recommendation")}</span>
          </button>
          <button
            className="scenario-step"
            type="button"
            data-choice="order"
            aria-controls="breno-order"
            {...ui.choice("scenario", "order", true)}
          >
            <span className="scenario-dot" aria-hidden="true"></span>
            <span>{ui.t("Ordem", "Work order")}</span>
          </button>
        </div>
        <div
          className="scenario-notes"
          data-explorer-notes="true"
          aria-live={ui.live("scenario")}
        >
          <article
            id="breno-signal"
            data-detail="signal"
            hidden={ui.shown("scenario") !== "signal"}
          >
            <h3>
              {ui.t(
                "A central identifica a falha",
                "The operations center identifies the fault",
              )}
            </h3>
            <p>
              {ui.t(
                "Um radar de uma avenida apresenta outra falha. A central consulta o registro no painel, localiza o equipamento no mapa e verifica seu histórico.",
                "A speed camera on an avenue fails again. The operations center checks the record on the dashboard, locates the equipment on the map and reviews its history.",
              )}
            </p>
          </article>
          <article
            id="breno-analysis"
            data-detail="analysis"
            hidden={ui.shown("scenario") !== "analysis"}
          >
            <h3>
              {ui.t(
                "O radar ganha prioridade",
                "The camera is given higher priority",
              )}
            </h3>
            <p>
              {ui.t(
                "Como as falhas se repetiram, o radar sobe na lista de prioridades. O sistema mostra ao operador quais ocorrências influenciaram essa classificação.",
                "The recurring faults move the camera up the priority list. The system shows the operator which incidents influenced the ranking.",
              )}
            </p>
          </article>
          <article
            id="breno-recommendation"
            data-detail="recommendation"
            hidden={ui.shown("scenario") !== "recommendation"}
          >
            <h3>
              {ui.t(
                "O sistema recomenda uma inspeção",
                "The system recommends an inspection",
              )}
            </h3>
            <p>
              {ui.t(
                "O sistema recomenda uma inspeção preventiva no radar. O gerente de operações analisa o histórico e decide se aprova a manutenção.",
                "The system recommends a preventive inspection of the camera. The operations manager reviews its history and decides whether to approve maintenance.",
              )}
            </p>
          </article>
          <article
            id="breno-order"
            data-detail="order"
            hidden={ui.shown("scenario") !== "order"}
          >
            <h3>
              {ui.t(
                "O sistema abre a ordem de manutenção",
                "The system opens a maintenance order",
              )}
            </h3>
            <p>
              {ui.t(
                "Com a aprovação, o sistema abre uma ordem de manutenção para o radar e registra a decisão. Se já houver uma ordem pendente para o mesmo equipamento, o sistema evita a duplicação.",
                "Once approved, the system opens a maintenance order for the camera and records the decision. If the equipment already has a pending order, the system avoids creating a duplicate.",
              )}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function CaseArchitecture({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="case-section architecture-section"
      id="breno-case-architecture"
      aria-labelledby="breno-architecture-title"
    >
      <div className="case-section-heading" data-reveal="true">
        <h2 id="breno-architecture-title">
          <SectionMark name="architecture" />
          {ui.t("Arquitetura por dentro", "Inside the architecture")}
        </h2>
        <p className="case-paragraph">
          {ui.t(
            "Um monólito modular em .NET com Clean Architecture. A interface React conversa com a API e a cartografia vem do OpenStreetMap. Selecione um bloco para ver o que ele faz.",
            "A modular .NET monolith using Clean Architecture. The React interface talks to the API, and map tiles come from OpenStreetMap. Select a block to see what it does.",
          )}
        </p>
      </div>
      <div className="case-access-highlight">
        <span className="tech-tag">JWT</span>
        <span className="tech-tag">RBAC</span>
        <p>
          {ui.t(
            "A API confere o JWT pra saber quem entrou. O perfil define o que cada pessoa pode fazer, como acompanhar o mapa, aprovar manutenção ou gerenciar contas.",
            "The API checks the JWT to identify who signed in. Each role defines what they can do, such as monitoring the map, approving maintenance, or managing accounts.",
          )}
        </p>
      </div>
      <div
        className="architecture-explorer"
        data-explorer="architecture"
        {...ui.explorer("architecture")}
      >
        <div
          className="arch-schematic"
          role="group"
          aria-label={ui.t(
            "Diagrama de arquitetura interativo",
            "Interactive architecture diagram",
          )}
        >
          <div className="arch-tier arch-browser">
            <div className="arch-caption">
              {ui.t("NAVEGADOR E CARTOGRAFIA", "BROWSER AND MAP TILES")}
            </div>
            <div className="arch-branch">
              <button
                className="arch-node"
                data-choice="frontend"
                type="button"
                aria-controls="breno-arch-frontend"
                {...ui.choice("architecture", "frontend", true)}
              >
                <strong>React + Leaflet</strong>
                <span>{ui.t("Interface e mapas", "Interface and maps")}</span>
              </button>
              <span className="arch-edge" aria-hidden="true">
                <span>tiles</span>
                <b>→</b>
              </span>
              <button
                className="arch-node arch-service"
                data-choice="map"
                type="button"
                aria-controls="breno-arch-map"
                {...ui.choice("architecture", "map", true)}
              >
                <strong>OpenStreetMap</strong>
                <span>{ui.t("Cartografia externa", "External map tiles")}</span>
              </button>
            </div>
          </div>
          <div
            className="arch-bridge"
            aria-label={ui.t(
              "Comunicação por HTTPS e JSON",
              "Communication via HTTPS and JSON",
            )}
          >
            <span aria-hidden="true">↓</span> HTTPS / JSON
          </div>
          <div className="arch-tier arch-backend">
            <div className="arch-caption">BACK-END .NET 10</div>
            <div className="arch-core">
              <button
                className="arch-node"
                data-choice="api"
                type="button"
                aria-controls="breno-arch-api"
                {...ui.choice("architecture", "api", true)}
              >
                <strong>API</strong>
                <span>
                  ASP.NET Core
                  <br />
                  JWT / RBAC
                </span>
              </button>
              <span className="arch-edge" aria-hidden="true">
                <b>→</b>
              </span>
              <button
                className="arch-node"
                data-choice="application"
                type="button"
                aria-controls="breno-arch-application"
                {...ui.choice("architecture", "application", true)}
              >
                <strong>Application</strong>
                <span>{ui.t("Casos de uso", "Use cases")}</span>
              </button>
              <span className="arch-edge" aria-hidden="true">
                <b>→</b>
              </span>
              <button
                className="arch-node"
                data-choice="domain"
                type="button"
                aria-controls="breno-arch-domain"
                {...ui.choice("architecture", "domain", true)}
              >
                <strong>Domain</strong>
                <span>{ui.t("Regras do sistema", "Domain rules")}</span>
              </button>
            </div>
          </div>
          <div className="arch-tier arch-integrations">
            <div className="arch-caption">
              {ui.t(
                "PERSISTÊNCIA E INTEGRAÇÕES",
                "PERSISTENCE AND INTEGRATIONS",
              )}
            </div>
            <div className="arch-persistence">
              <button
                className="arch-node"
                data-choice="infrastructure"
                type="button"
                aria-controls="breno-arch-infrastructure"
                {...ui.choice("architecture", "infrastructure", true)}
              >
                <strong>Infrastructure</strong>
                <span>
                  {ui.t("Dados e integrações", "Data and integrations")}
                </span>
              </button>
              <span className="arch-edge" aria-hidden="true">
                <b>→</b>
              </span>
              <div className="arch-targets">
                <button
                  className="arch-node arch-service"
                  data-choice="database"
                  type="button"
                  aria-controls="breno-arch-database"
                  {...ui.choice("architecture", "database", true)}
                >
                  <strong>SQL Server</strong>
                  <span>Azure SQL</span>
                </button>
                <button
                  className="arch-node arch-service"
                  data-choice="email"
                  type="button"
                  aria-controls="breno-arch-email"
                  {...ui.choice("architecture", "email", true)}
                >
                  <strong>Resend</strong>
                  <span>
                    {ui.t("E-mail transacional", "Transactional email")}
                  </span>
                </button>
              </div>
            </div>
            <div className="arch-contract">
              {ui.t(
                "A API compõe a infraestrutura, que implementa os contratos da aplicação e do domínio.",
                "The API wires infrastructure, which implements contracts from the application and domain layers.",
              )}
            </div>
          </div>
        </div>
        <div
          className="arch-notes"
          data-explorer-notes="true"
          aria-live={ui.live("architecture")}
        >
          <article
            id="breno-arch-frontend"
            data-detail="frontend"
            hidden={ui.shown("architecture") !== "frontend"}
          >
            <h3>React + Leaflet</h3>
            <p>
              {ui.t(
                "React 19 e Vite 8 organizam telas, componentes e hooks. React Leaflet e leaflet.heat renderizam marcadores e camadas. A interface consulta a API, adapta a navegação ao perfil e sinaliza dados desatualizados.",
                "React 19 and Vite 8 organize pages, components and hooks. React Leaflet and leaflet.heat draw markers and layers. The interface calls the API, adapts navigation to each role and flags stale data.",
              )}
            </p>
          </article>
          <article
            id="breno-arch-map"
            data-detail="map"
            hidden={ui.shown("architecture") !== "map"}
          >
            <h3>OpenStreetMap</h3>
            <p>
              {ui.t(
                "O navegador carrega a cartografia. As posições, estados e indicadores que aparecem sobre ela vêm dos registros operacionais do S.E.N.T.R.A.",
                "The browser loads the map tiles. The positions, statuses and indicators overlaid on the map come from S.E.N.T.R.A.’s operational records.",
              )}
            </p>
          </article>
          <article
            id="breno-arch-api"
            data-detail="api"
            hidden={ui.shown("architecture") !== "api"}
          >
            <h3>API</h3>
            <p>
              {ui.t(
                "Os controllers ASP.NET Core recebem requisições, aplicam políticas de autorização e chamam os casos de uso. O middleware fornece respostas de erro controladas e a API compõe as dependências do sistema.",
                "ASP.NET Core controllers receive requests, enforce authorization policies and call use cases. Middleware provides controlled error responses, and the API wires the system’s dependencies.",
              )}
            </p>
          </article>
          <article
            id="breno-arch-application"
            data-detail="application"
            hidden={ui.shown("architecture") !== "application"}
          >
            <h3>Application</h3>
            <p>
              {ui.t(
                "Orquestra casos de uso para inventário, operação e análise preditiva. Concentra validação com FluentValidation, DTOs, tratamento de datas em UTC e a explicação dos fatores de risco.",
                "Orchestrates inventory, operations and predictive use cases. It handles FluentValidation, DTOs, UTC date mapping and explanations of risk factors.",
              )}
            </p>
          </article>
          <article
            id="breno-arch-domain"
            data-detail="domain"
            hidden={ui.shown("architecture") !== "domain"}
          >
            <h3>Domain</h3>
            <p>
              {ui.t(
                "Define entidades, categorias, regras de transição de estado e contratos de persistência. As regras de equipamentos, agentes e manutenção ficam independentes do HTTP e do EF Core.",
                "Defines entities, categories, state transitions and persistence contracts. Equipment, agent and maintenance rules stay independent of HTTP and EF Core.",
              )}
            </p>
          </article>
          <article
            id="breno-arch-infrastructure"
            data-detail="infrastructure"
            hidden={ui.shown("architecture") !== "infrastructure"}
          >
            <h3>Infrastructure</h3>
            <p>
              {ui.t(
                "Implementa repositórios, migrations e persistência com EF Core. Também integra o transporte de e-mail e aplica transações e restrições para proteger as decisões de manutenção.",
                "Implements repositories, migrations and persistence with EF Core. It also integrates email delivery and uses transactions and constraints to protect maintenance decisions.",
              )}
            </p>
          </article>
          <article
            id="breno-arch-database"
            data-detail="database"
            hidden={ui.shown("architecture") !== "database"}
          >
            <h3>SQL Server / Azure SQL</h3>
            <p>
              {ui.t(
                "Guarda inventário, histórico, manutenção e decisões operacionais. Índices e regras de integridade ajudam a evitar duplicidade. Sete migrations versionam o schema, com aplicação explícita antes da publicação.",
                "Stores inventory, history, maintenance and operational decisions. Indexes and integrity rules help prevent duplicates. Seven migrations version the schema, which is applied explicitly before release.",
              )}
            </p>
          </article>
          <article
            id="breno-arch-email"
            data-detail="email"
            hidden={ui.shown("architecture") !== "email"}
          >
            <h3>Resend</h3>
            <p>
              {ui.t(
                "O back-end usa o Resend para enviar a mensagem de recuperação de conta. O fluxo apresenta um link temporário de uso único e mantém o provedor fora do navegador.",
                "The backend uses Resend to deliver account recovery email. The flow provides a short-lived, single-use link and keeps the provider off the browser.",
              )}
            </p>
          </article>
        </div>
      </div>
      <a
        className="case-link"
        href="https://github.com/yBreno/S.E.N.T.R.A/blob/main/docs/arquitetura.md"
        target="_blank"
        rel="noopener"
      >
        <span>
          {ui.t(
            "Consultar arquitetura no GitHub",
            "Read the architecture on GitHub",
          )}
        </span>{" "}
        ↗
      </a>
    </section>
  );
}

export function CaseDecisions({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="case-section decisions-section"
      aria-labelledby="breno-decisions-title"
    >
      <h2 id="breno-decisions-title">
        <SectionMark name="decisions" />
        {ui.t("Decisões de engenharia", "Engineering decisions")}
      </h2>
      <div className="decisions-grid">
        <article data-reveal="true">
          <h3>{ui.t("Risco explicável", "Explainable risk")}</h3>
          <p>
            {ui.t(
              "A equipe usou regras heurísticas para sugerir prioridades. Mostrar os fatores e a cobertura do histórico permite ao operador entender cada recomendação.",
              "The team used heuristic rules to suggest priorities. Showing the factors and historical coverage lets operators understand each recommendation.",
            )}
          </p>
        </article>
        <article data-reveal="true">
          <h3>
            {ui.t(
              "Dados desatualizados ficam visíveis",
              "Stale data is visible",
            )}
          </h3>
          <p>
            {ui.t(
              "As consultas periódicas preservam a última resposta válida quando uma fonte falha e sinalizam o que ficou desatualizado. As datas são apresentadas no fuso do navegador.",
              "Periodic requests preserve the last valid response when a source fails and flag what has gone stale. Timestamps are displayed in the browser’s time zone.",
            )}
          </p>
        </article>
        <article data-reveal="true">
          <h3>
            {ui.t(
              "Permissões aplicadas na API",
              "Permissions enforced by the API",
            )}
          </h3>
          <p>
            {ui.t(
              "O servidor valida a sessão JWT e autoriza cada operação por perfil. As senhas são protegidas com BCrypt. A gestão de contas e a revogação de sessões ficam com a administração.",
              "The server validates JWT sessions and authorizes each operation by role. Passwords are protected with BCrypt. Administrators handle account management and session revocation.",
            )}
          </p>
        </article>
        <article data-reveal="true">
          <h3>
            {ui.t(
              "Manutenção sem ordens duplicadas",
              "Maintenance without duplicate orders",
            )}
          </h3>
          <p>
            {ui.t(
              "Restrições de integridade e transações protegem o vínculo entre uma recomendação aceita e a ordem que ela gera, inclusive quando operadores trabalham em paralelo.",
              "Integrity constraints and transactions protect the link between an accepted recommendation and the resulting work order, including when operators work concurrently.",
            )}
          </p>
        </article>
      </div>
      <details className="case-roles">
        <summary>
          <span>
            {ui.t(
              "Explorar os cinco perfis de acesso",
              "Explore the five access roles",
            )}
          </span>
          <span aria-hidden="true">+</span>
        </summary>
        <dl>
          <div>
            <dt>{ui.t("Administrador", "Administrator")}</dt>
            <dd>
              {ui.t(
                "Gestão operacional e administração de usuários.",
                "Operations management and user administration.",
              )}
            </dd>
          </div>
          <div>
            <dt>{ui.t("Gerente de operações", "Operations manager")}</dt>
            <dd>
              {ui.t(
                "Inventário, análise de risco, decisões e manutenção.",
                "Inventory, risk analysis, decisions and maintenance.",
              )}
            </dd>
          </div>
          <div>
            <dt>{ui.t("Operador da central", "Operations center operator")}</dt>
            <dd>
              {ui.t(
                "Monitoramento, análise manual e ações operacionais autorizadas.",
                "Monitoring, manual analysis and permitted operational actions.",
              )}
            </dd>
          </div>
          <div>
            <dt>{ui.t("Técnico de manutenção", "Maintenance technician")}</dt>
            <dd>
              {ui.t(
                "Equipamentos, risco por equipamento e gestão da manutenção.",
                "Equipment, equipment-level risk and maintenance management.",
              )}
            </dd>
          </div>
          <div>
            <dt>{ui.t("Agente de campo", "Field agent")}</dt>
            <dd>
              {ui.t(
                "Acesso restrito ao próprio registro profissional e à própria posição.",
                "Access limited to their own agent record and position.",
              )}
            </dd>
          </div>
        </dl>
      </details>
    </section>
  );
}

export function CaseDelivery({ ui }: { ui: PortfolioUI }) {
  return (
    <section className="case-section delivery-section" id="breno-case-delivery">
      <h2>
        <SectionMark name="delivery" />
        {ui.t("Qualidade e entrega", "Quality and delivery")}
      </h2>
      <div className="delivery-grid">
        <article className="delivery-card test-card" data-reveal="true">
          <h3>{ui.t("Validação da equipe", "Team validation")}</h3>
          <p className="test-total">
            <strong>591</strong>{" "}
            <span>{ui.t("testes aprovados", "passing tests")}</span>
          </p>
          <div className="test-split" aria-hidden="true">
            <span></span>
            <span></span>
          </div>
          <div className="test-breakdown">
            <span>
              <b>374</b> back-end · xUnit
            </span>
            <span>
              <b>217</b> front-end · node:test
            </span>
          </div>
          <p className="case-paragraph">
            {ui.t(
              "A validação local de 25/10/2026 cobre inventário, risco, recomendações, contratos de API, mapa, navegação e permissões. Os builds e o ESLint também passaram.",
              "Local validation on October 25, 2026 covered inventory, risk, recommendations, API contracts, maps, navigation and permissions. Builds and ESLint passed too.",
            )}
          </p>
          <a
            className="case-link"
            href="https://github.com/yBreno/S.E.N.T.R.A#testes-e-qualidade"
            target="_blank"
            rel="noopener"
          >
            <span>{ui.t("Registro dos testes", "Test report")}</span> ↗
          </a>
        </article>
        <article className="delivery-card" data-reveal="true">
          <h3>{ui.t("Demonstração isolada", "Isolated demo")}</h3>
          <p className="case-paragraph">
            {ui.t(
              "O ambiente local usa SQL Server LocalDB e dados sintéticos. Assim dá para repetir os cenários do desafio sem tocar no ambiente de produção.",
              "The local environment uses SQL Server LocalDB and synthetic data, so the challenge scenarios can be repeated separately from production.",
            )}
          </p>
          <div className="demo-facts">
            <span>
              <b>79</b>{" "}
              <span>{ui.t("registros sintéticos", "synthetic records")}</span>
            </span>
            <span>
              <b>12</b> <span>{ui.t("equipamentos", "assets")}</span>
            </span>
            <span>
              <b>9</b> <span>{ui.t("agentes", "agents")}</span>
            </span>
            <span>
              <b>9</b>{" "}
              <span>{ui.t("ordens de manutenção", "work orders")}</span>
            </span>
          </div>
          <a
            className="case-link"
            href="https://github.com/yBreno/S.E.N.T.R.A/blob/main/docs/demo/preparacao-ambiente.md"
            target="_blank"
            rel="noopener"
          >
            <span>{ui.t("Guia da demo", "Demo guide")}</span> ↗
          </a>
        </article>
      </div>
      <article className="deploy-card" data-reveal="true">
        <div>
          <h3>{ui.t("Publicação no Azure", "Azure deployment")}</h3>
          <p className="case-paragraph">
            {ui.t(
              "Os workflows do GitHub Actions publicam pela branch main. O plano de entrega valida a compatibilidade entre schema, API e interface nessa ordem.",
              "GitHub Actions workflows deploy from main. The release plan checks compatibility between the schema, API and interface in that order.",
            )}
          </p>
        </div>
        <ol
          className="deploy-chain"
          aria-label={ui.t("Ordem de publicação", "Release order")}
        >
          <li>
            <span>Schema</span>
            <strong>Azure SQL</strong>
          </li>
          <li>
            <span>API</span>
            <strong>Azure App Service</strong>
          </li>
          <li>
            <span>Front-end</span>
            <strong>Azure Static Web Apps</strong>
          </li>
        </ol>
      </article>
    </section>
  );
}

export function CaseContribution({ ui }: { ui: PortfolioUI }) {
  return (
    <section
      className="case-section contribution-section"
      id="breno-case-contribution"
      data-reveal="true"
    >
      <div className="case-section-heading">
        <h2>
          <SectionMark name="contribution" />
          {ui.t("Minha contribuição", "My contribution")}
        </h2>
        <p className="case-paragraph">
          {ui.t(
            "Trabalhei na Cidade Preditiva, nos testes da demonstração e na publicação da API. O GitHub registra o que entrou em cada frente.",
            "I worked on Predictive City, demo tests and API deployment. GitHub shows what went into each part.",
          )}
        </p>
      </div>
      <div className="contribution-grid">
        <article>
          <h3>
            {ui.t(
              "Back-end e análise preditiva",
              "Backend and predictive analysis",
            )}
          </h3>
          <p>
            {ui.t(
              "Contribuições em risco, incidentes, recomendações e mapas de calor. Também trabalhei na tela da Cidade Preditiva.",
              "Contributions to risk, incidents, recommendations and heatmaps. I also worked on the Predictive City screen.",
            )}
          </p>
          <a
            className="case-link"
            href="https://github.com/yBreno/S.E.N.T.R.A/pull/2"
            target="_blank"
            rel="noopener"
          >
            <span>{ui.t("Ver o PR de back-end", "View backend PR")}</span> ↗
          </a>
        </article>
        <article>
          <h3>{ui.t("Testes da demo", "Demo tests")}</h3>
          <p>
            {ui.t(
              "Cobertura para o ambiente de avaliação com dados fictícios.",
              "Test coverage for the evaluation environment with synthetic data.",
            )}
          </p>
          <a
            className="case-link"
            href="https://github.com/yBreno/S.E.N.T.R.A/commit/d456572afb9f8dcb003624dc27431f9821063e3d"
            target="_blank"
            rel="noopener"
          >
            <span>
              {ui.t("Ver o commit de testes", "View the test commit")}
            </span>{" "}
            ↗
          </a>
        </article>
        <article>
          <h3>{ui.t("Deploy da API", "API deployment")}</h3>
          <p>
            {ui.t(
              "Ajustes no fluxo de publicação da API no Azure pela branch principal.",
              "Updates to the API deployment workflow on Azure from the main branch.",
            )}
          </p>
          <a
            className="case-link"
            href="https://github.com/yBreno/S.E.N.T.R.A/commit/5122953c60e028623dadb5ab412312ae603662a6"
            target="_blank"
            rel="noopener"
          >
            <span>
              {ui.t("Ver o commit do deploy", "View the deployment commit")}
            </span>{" "}
            ↗
          </a>
        </article>
      </div>
      <div className="case-team">
        <strong>{ui.t("Equipe", "Team")}</strong>
        <a href="https://github.com/yBreno" target="_blank" rel="noopener">
          Breno Redusino ↗
        </a>
        <a href="https://github.com/B-3L14" target="_blank" rel="noopener">
          Lucas Belia ↗
        </a>
        <a href="https://github.com/caua-dias" target="_blank" rel="noopener">
          Caua Souza Dias ↗
        </a>
      </div>
    </section>
  );
}

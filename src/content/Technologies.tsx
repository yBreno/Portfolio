import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Braces, Database, Layers3, Monitor, Workflow } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioUI } from "../portfolio";
import { scrollWithMotion } from "../motion";
import { TechnologyIcons } from "./TechnologyIcons";
import type { Technology } from "./TechnologyIcons";

gsap.registerPlugin(ScrollTrigger);

const groups = [
  {
    id: "backend", icon: Braces, label: ["Back-end", "Backend"],
    text: ["APIs, regras de negócio e integrações. É onde eu mais gosto de trabalhar.", "APIs, business rules, and integrations. This is where I most enjoy working."],
    example: ["Irminsul · API de personagens", "Irminsul · Character API"],
    tools: ["csharp", "aspnet", "efcore", "nodejs", "express", "python", "flask"],
  },
  {
    id: "frontend", icon: Monitor, label: ["Interfaces", "Interfaces"],
    text: ["Do mapa operacional do S.E.N.T.R.A. aos testes de layout no Focus Flow.", "From the S.E.N.T.R.A. operations map to experimenting with layouts in Focus Flow."],
    example: ["Focus Flow · Tailwind na prática", "Focus Flow · Learning Tailwind by building"],
    tools: ["react", "typescript", "javascript", "vite", "tailwind", "html", "css", "bootstrap"],
  },
  {
    id: "data", icon: Database, label: ["Dados & nuvem", "Data & cloud"],
    text: ["Bancos relacionais, documentos e o caminho entre rodar localmente e colocar no ar.", "Relational databases, documents, and the path from running locally to going live."],
    example: ["GameBoxd · Catálogo em SQLite", "GameBoxd · SQLite game catalog"],
    tools: ["sqlserver", "sqlite", "mysql", "mongo", "firebase", "postgresql", "azure"],
  },
  {
    id: "delivery", icon: Workflow, label: ["Ferramentas & entrega", "Tools & delivery"],
    text: ["Da documentação da API ao deploy automatizado. E um espaço pra criar jogos.", "From documenting an API to automating deployment. Plus room to make games."],
    example: ["S.E.N.T.R.A. · CI/CD no Azure", "S.E.N.T.R.A. · CI/CD on Azure"],
    tools: ["git", "actions", "docker", "swagger", "jwt", "godot"],
  },
] as const satisfies readonly {
  id: string;
  icon: typeof Braces;
  label: readonly [string, string];
  text: readonly [string, string];
  example: readonly [string, string];
  tools: readonly Technology[];
}[];

export function Technologies({ ui }: { ui: PortfolioUI }) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const root = section.current;
    const pin = panel.current;
    const windowElement = viewport.current;
    const rail = track.current;
    if (ui.isCase || !root || !pin || !windowElement || !rail) return;

    const layouts = gsap.matchMedia();
    layouts.add("(min-width: 850px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)", () => {
      root.dataset.scrollRail = "true";
      const travel = () => Math.max(0, rail.scrollWidth - windowElement.clientWidth);
      const update = (trigger: ScrollTrigger) => {
        root.style.setProperty("--rail-progress", String(trigger.progress));
        setActive(Math.round(trigger.progress * (groups.length - 1)));
      };
      const animation = gsap.to(rail, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          pin,
          start: "top 84px",
          end: () => `+=${travel()}`,
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: update,
          onRefresh: update,
        },
      });
      strip.current = animation.scrollTrigger ?? null;
      const afterFonts = () => { if (strip.current) ScrollTrigger.refresh(); };
      const frame = requestAnimationFrame(afterFonts);
      void document.fonts.ready.then(afterFonts);

      return () => {
        cancelAnimationFrame(frame);
        strip.current = null;
        delete root.dataset.scrollRail;
        root.style.removeProperty("--rail-progress");
      };
    });
    return () => layouts.revert();
  }, [ui.isCase]);

  useLayoutEffect(() => {
    if (strip.current) ScrollTrigger.refresh();
  }, [ui.language]);

  function jumpTo(index: number) {
    const scroll = strip.current;
    if (!scroll) return;
    const top = scroll.start + (scroll.end - scroll.start) * index / (groups.length - 1);
    if (!scrollWithMotion(top, true)) scroll.scroll(top);
    scroll.update();
  }

  return (
    <section ref={section} className="technology-section" id="tecnologias" aria-labelledby="technology-title">
      <div className="technology-panel home-shell" ref={panel}>
        <header className="home-section-heading technology-heading">
          <div>
            <p className="home-kicker"><Layers3 size={15} /> {ui.t("Stack & ferramentas", "Stack & tools")}</p>
            <h2 id="technology-title">{ui.t("Com o que eu construo.", "What I build with.")}</h2>
          </div>
          <p>{ui.t("As tecnologias que aparecem quando uma ideia vira projeto.", "The tools I reach for when an idea becomes a project.")}</p>
        </header>
        <div className="technology-window" ref={viewport}>
          <div className="technology-track" ref={track}>
            {groups.map(({id, icon: Icon, label, text, example, tools}) => (
              <article className="technology-card" data-category={id} key={id}>
                <div className="technology-copy">
                  <span className="technology-category-icon" aria-hidden="true"><Icon size={24} /></span>
                  <h3>{ui.t(label[0], label[1])}</h3>
                  <p>{ui.t(text[0], text[1])}</p>
                  <span className="technology-example">{ui.t(example[0], example[1])}</span>
                </div>
                <TechnologyIcons className="technology-orbit" items={tools} />
              </article>
            ))}
          </div>
        </div>
        <div className="technology-controls">
          <div role="group" aria-label={ui.t("Grupos de tecnologias", "Technology groups")}>
            {groups.map(({id, label}, index) => (
              <button key={id} type="button" aria-current={active === index ? "step" : undefined} onClick={() => jumpTo(index)}>
                {ui.t(label[0], label[1])}
              </button>
            ))}
          </div>
          <span aria-hidden="true">{ui.t("Role para percorrer", "Scroll to explore")} <ArrowRight size={15} /></span>
          <div className="technology-progress" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  );
}

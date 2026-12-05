import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { SiteHeader, SiteFooter } from "./content/SiteChrome";
import { Hero, Profile, Contact } from "./content/Home";
import { Technologies } from "./content/Technologies";
import { Projects } from "./content/Projects";
import { Credentials } from "./content/Career";
import {
  CaseIntro,
  CaseOverview,
  CaseModules,
  CaseScenario,
  CaseArchitecture,
  CaseDecisions,
  CaseDelivery,
  CaseContribution,
} from "./content/Sentra";
import { animateDial, usePortfolioMotion } from "./motion";
import { useNavigation } from "./useNavigation";
import sentraLogo from "./assets/sentra-transition.png";
import {
  isCaseHash,
  navigation,
  readLanguage,
  startChoices,
} from "./portfolio";
import type { Language, PortfolioUI } from "./portfolio";
import "./styles.css";
import "lenis/dist/lenis.css";
import "./home.css";

type Group = keyof typeof startChoices;
type Inspection = { group: Group; value: string; announce: boolean };

function App() {
  const root = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState(readLanguage);
  const { hash, curtain, mark, openingCase, navigate } = useNavigation();
  const [chosen, setChosen] = useState(startChoices);
  const [inspection, setInspection] = useState<Inspection | null>(null);
  const [calibrated, setCalibrated] = useState(false);
  const isCase = isCaseHash(hash);
  const t = (pt: string, en: string) => (language === "pt" ? pt : en);
  const shown = (group: Group) =>
    inspection?.group === group ? inspection.value : chosen[group];
  const clearInspection = (group: Group) =>
    setInspection((current) => (current?.group === group ? null : current));

  usePortfolioMotion(root);
  useEffect(() => setInspection(null), [hash]);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = isCase
      ? "S.E.N.T.R.A. · Breno Redusino"
      : language === "pt"
        ? "Breno Redusino · Da oficina para o código"
        : "Breno Redusino · From the workshop to code";
  }, [language, isCase]);

  function changeLanguage(value: Language) {
    setLanguage(value);
    try {
      localStorage.setItem("portfolio-language", value);
    } catch {
      // Language switching also works when storage is unavailable.
    }
  }

  const ui: PortfolioUI = {
    t,
    language,
    setLanguage: changeLanguage,
    hash,
    isCase,
    chosen,
    shown,
    calibrated,
    currentLink(href) {
      if (href === navigation.case && isCase) return "page";
      if (href === navigation.home && hash === href) return "page";
      return hash === href ? "location" : undefined;
    },
    calibrate(event) {
      setCalibrated(true);
      animateDial(event.currentTarget);
    },
    choice(group, value, preview) {
      return {
        "aria-pressed": chosen[group] === value,
        "data-inspected": preview ? shown(group) === value : undefined,
        onClick: () => {
          setChosen((current) => ({ ...current, [group]: value }));
          setInspection(preview ? { group, value, announce: true } : null);
        },
        onFocus: preview
          ? () => setInspection({ group, value, announce: true })
          : undefined,
        onPointerEnter: preview
          ? (event) => {
              if (event.pointerType === "mouse")
                setInspection({ group, value, announce: false });
            }
          : undefined,
      };
    },
    explorer(group) {
      return {
        "data-showing": shown(group),
        onPointerLeave: () => clearInspection(group),
        onBlur: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            clearInspection(group);
        },
      };
    },
    live: (group) =>
      inspection?.group === group && inspection.announce ? "polite" : "off",
  };

  return (
    <div id="breno-portfolio" data-view={isCase ? "case" : "home"} ref={root} onClick={navigate}>

      <div
        className="case-transition"
        ref={curtain}
        hidden={!openingCase}
        aria-hidden="true"
      >
        <div className="case-transition-frame">
          <img
            ref={mark}
            src={sentraLogo}
            alt=""
            className="case-transition-logo"
          />
        </div>
      </div>
      <a
        className="skip-link"
        href={isCase ? navigation.case : navigation.home}
      >
        {t("Pular para o conteúdo", "Skip to content")}
      </a>
      <div className="portfolio">
        <SiteHeader ui={ui} />
        <main id="inicio" className="screen" hidden={isCase} tabIndex={-1}>
          <Hero ui={ui} />
          <Profile ui={ui} />
          <Technologies ui={ui} />

          <Projects ui={ui} />
          <Credentials ui={ui} />
          <Contact ui={ui} />
        </main>
        <main
          id="sentra"
          className="screen case-screen"
          hidden={!isCase}
          tabIndex={-1}
        >
          <CaseIntro ui={ui} />
          <CaseOverview ui={ui} />
          <CaseModules ui={ui} />
          <CaseScenario ui={ui} />
          <CaseArchitecture ui={ui} />
          <CaseDecisions ui={ui} />
          <CaseDelivery ui={ui} />
          <CaseContribution ui={ui} />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

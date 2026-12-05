import type { FocusEvent, MouseEvent, PointerEvent } from "react";

export type Language = "pt" | "en";
type ChoiceGroup = "chapter" | "game" | "module" | "architecture";

export const startChoices: Record<ChoiceGroup, string> = {
  chapter: "me",
  game: "minecraft",
  module: "predictive",
  architecture: "application",
};

export const navigation = {
  home: "#inicio",
  about: "#breno-about",
  technologies: "#tecnologias",
  projects: "#breno-project-list",
  credentials: "#certificacoes",
  contact: "#contato",
  case: "#sentra",
};

export interface PortfolioUI {
  t: (pt: string, en: string) => string;
  language: Language;
  setLanguage: (language: Language) => void;
  hash: string;
  currentLink: (href: string) => "page" | "location" | undefined;
  isCase: boolean;
  calibrated: boolean;
  calibrate: (event: MouseEvent<HTMLButtonElement>) => void;
  chosen: Record<ChoiceGroup, string>;
  shown: (group: ChoiceGroup) => string;
  choice: (
    group: ChoiceGroup,
    value: string,
    preview?: boolean,
  ) => {
    "aria-pressed": boolean;
    "data-inspected"?: boolean;
    onClick: () => void;
    onFocus?: () => void;
    onPointerEnter?: (event: PointerEvent<HTMLButtonElement>) => void;
  };
  explorer: (group: ChoiceGroup) => {
    "data-showing": string;
    onPointerLeave: () => void;
    onBlur: (event: FocusEvent<HTMLDivElement>) => void;
  };
  live: (group: ChoiceGroup) => "polite" | "off";
}

export function readHash() {
  const aliases: Record<string, string> = {
    "#topo": navigation.home,
    "#inicial": navigation.home,
    "#sobre-mim": navigation.about,
    "#formacao": navigation.about,
    "#projetos": navigation.projects,
  };
  const hash = window.location.hash;
  return Object.hasOwn(aliases, hash) ? aliases[hash] : hash || navigation.home;
}

export function isCaseHash(hash: string) {
  return hash === navigation.case || hash.startsWith("#breno-case-");
}

export function readLanguage(): Language {
  try {
    return localStorage.getItem("portfolio-language") === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

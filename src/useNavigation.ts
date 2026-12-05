import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { allowsMotion, scrollWithMotion } from "./motion";
import { isCaseHash, navigation, readHash } from "./portfolio";

type Mode = "initial" | "smooth" | "instant" | "skip";

export function useNavigation() {
  const [location, setLocation] = useState(() => ({
    hash: readHash(),
    mode: "initial" as Mode,
  }));
  const [pending, setPending] = useState<string | null>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLImageElement>(null);

  function visit(hash: string, mode: Mode) {
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    setLocation({ hash, mode });
  }

  useEffect(() => {
    const sync = () => {
      setPending(null);
      const hash = readHash();
      setLocation((current) =>
        current.hash === hash ? current : { hash, mode: "instant" },
      );
    };
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPending(null);
    };
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => {
      if (motion.matches) setPending(null);
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    window.addEventListener("keydown", dismiss);
    motion.addEventListener("change", reduce);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("keydown", dismiss);
      motion.removeEventListener("change", reduce);
    };
  }, []);

  useLayoutEffect(() => {
    const { hash, mode } = location;
    if (mode === "initial" && !window.location.hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    if (mode !== "initial") {
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }

    const behavior = mode === "smooth" && allowsMotion() ? "smooth" : "instant";
    if (
      mode !== "skip" &&
      (hash === navigation.home || hash === navigation.case)
    ) {
      if (!scrollWithMotion(0, behavior === "instant")) window.scrollTo({ top: 0, behavior });
    } else {
      if (!scrollWithMotion(target, behavior === "instant")) target.scrollIntoView({ block: "start", behavior });
    }
  }, [location]);

  useLayoutEffect(() => {
    const layer = curtain.current;
    const logo = mark.current;
    if (!pending || !layer || !logo) return;
    const destination = pending;
    if (!allowsMotion()) {
      visit(destination, "instant");
      setPending(null);
      return;
    }

    const animations: Animation[] = [];
    let cancelled = false;
    const play = (
      element: Element,
      frames: Keyframe[],
      duration: number,
      easing: string,
    ) => {
      const animation = element.animate(frames, {
        duration,
        easing,
        fill: "both",
      });
      animations.push(animation);
      return animation.finished;
    };

    async function showCase(layer: HTMLDivElement, logo: HTMLImageElement) {
      try {
        await Promise.all([
          play(layer, [{ opacity: 0 }, { opacity: 1 }], 265, "ease-out"),
          play(
            logo,
            [
              { transform: "scale(.48) translateY(20px)", opacity: 0 },
              { transform: "scale(1) translateY(0)", opacity: 1, offset: 0.82 },
              { transform: "scale(1.08) translateY(0)", opacity: 1 },
            ],
            470,
            "cubic-bezier(.2,.75,.25,1)",
          ),
        ]);
        if (cancelled) return;
        visit(destination, "instant");
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
        if (cancelled) return;
        await Promise.all([
          play(layer, [{ opacity: 1 }, { opacity: 0 }], 370, "ease-in-out"),
          play(
            logo,
            [
              { transform: "scale(1.08)", opacity: 1 },
              { transform: "scale(1.36)", opacity: 0 },
            ],
            350,
            "cubic-bezier(.4,0,.65,1)",
          ),
        ]);
      } catch (error) {
        if (
          !cancelled &&
          !(error instanceof DOMException && error.name === "AbortError")
        ) {
          visit(destination, "instant");
        }
      } finally {
        if (!cancelled) setPending(null);
      }
    }

    void showCase(layer, logo);
    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
    };
  }, [pending]);

  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    )
      return;
    const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = anchor?.getAttribute("href");
    if (!hash || !document.getElementById(hash.slice(1))) return;
    event.preventDefault();
    if (pending) return;

    if (anchor?.classList.contains("skip-link")) {
      visit(hash, "skip");
      return;
    }
    const nextIsCase = isCaseHash(hash);
    const currentIsCase = isCaseHash(location.hash);
    if (nextIsCase && !currentIsCase && allowsMotion()) {
      setPending(hash);
      return;
    }
    visit(hash, nextIsCase === currentIsCase ? "smooth" : "instant");
  }

  return {
    hash: location.hash,
    curtain,
    mark,
    openingCase: pending !== null,
    navigate,
  };
}

import { useEffect } from "react";
import type { RefObject } from "react";
import Lenis from "lenis";

let smoothScroll: Lenis | undefined;

export function scrollWithMotion(target: number | HTMLElement, instant: boolean) {
  if (!smoothScroll) return false;
  if (instant) smoothScroll.resize();
  smoothScroll.scrollTo(target, { immediate: instant });
  return true;
}

export function allowsMotion() {
  return matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

export function animateArrival(
  element: Element,
  distance = 12,
  duration = 380,
) {
  if (!allowsMotion()) return;
  for (const animation of element.getAnimations()) {
    if (animation.id === "portfolio-arrival") animation.cancel();
  }
  const animation = element.animate(
    [
      { translate: `0 ${distance}px`, opacity: 0.68 },
      { translate: "0 0", opacity: 1 },
    ],
    { duration, easing: "cubic-bezier(.2,.75,.25,1)" },
  );
  animation.id = "portfolio-arrival";
}

export function animateDial(button: HTMLButtonElement) {
  const sweep = button.querySelector(".dial-sweep");
  if (!sweep || !allowsMotion()) return;
  for (const animation of sweep.getAnimations()) animation.cancel();
  sweep.animate(
    [
      { transform: "rotate(-65deg)", opacity: 0.12 },
      { opacity: 0.93, offset: 0.42 },
      { transform: "rotate(295deg)", opacity: 0 },
    ],
    { duration: 850, easing: "cubic-bezier(.35,.08,.21,1)" },
  );
}

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function usePortfolioMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const surface = root.current;
    if (!surface) return;
    const listeners = new AbortController();
    const finePointer = matchMedia("(pointer: fine)");
    const hero = surface.querySelector<HTMLElement>(".hero");
    const dial = surface.querySelector<HTMLElement>(".dial");
    const marks = [...surface.querySelectorAll<SVGElement>(".section-mark")];
    const timeline = surface.querySelector(".scenario-timeline");
    const stops = Array.from(
      surface.querySelectorAll<HTMLElement>(".scenario-stage"),
      (stage) => ({ stage, dot: stage.querySelector(".scenario-dot") }),
    );
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = matchMedia("(hover: hover) and (pointer: fine)");
    let drawingFrame = 0;

    function updateSmoothScrolling() {
      smoothScroll?.destroy();
      smoothScroll = motion.matches && desktop.matches
        ? new Lenis({ autoRaf: true, smoothWheel: true, lerp: 0.105 })
        : undefined;
    }

    for (const preference of [motion, desktop]) {
      preference.addEventListener("change", updateSmoothScrolling, { signal: listeners.signal });
    }
    updateSmoothScrolling();

    function scheduleDrawing() {
      if (drawingFrame) return;
      drawingFrame = requestAnimationFrame(() => {
        drawingFrame = 0;
        const bottom = window.innerHeight * 0.98;
        const distance = window.innerHeight * 0.27;
        const progress = marks.map((mark) => {
          const { top, width } = mark.getBoundingClientRect();
          if (!width || !motion.matches) return 1;
          return clampProgress((bottom - top) / distance);
        });
        const centers =
          motion.matches && timeline?.getClientRects().length
            ? stops.map(({ stage, dot }) => {
                const { top, height } = (dot ?? stage).getBoundingClientRect();
                return top + height / 2;
              })
            : [];

        marks.forEach((mark, index) => {
          mark.style.setProperty("--ink-progress", progress[index].toFixed(3));
        });
        const readingLine = window.innerHeight * 0.66;
        centers.forEach((center, index) => {
          const { stage } = stops[index];
          const next = centers[index + 1];
          const reached = readingLine >= center;
          stage.toggleAttribute("data-reached", reached);
          stage.toggleAttribute(
            "data-current",
            reached && (next === undefined || readingLine < next),
          );

          if (next !== undefined) {
            const fill = clampProgress((readingLine - center) / (next - center));
            stage.style.setProperty("--scenario-progress", fill.toFixed(3));
          }
        });
      });
    }

    window.addEventListener("scroll", scheduleDrawing, {
      passive: true,
      signal: listeners.signal,
    });
    window.addEventListener("resize", scheduleDrawing, {
      signal: listeners.signal,
    });
    motion.addEventListener("change", scheduleDrawing, {
      signal: listeners.signal,
    });
    const layout = new ResizeObserver(scheduleDrawing);
    layout.observe(surface);
    for (const { stage } of stops) layout.observe(stage);
    scheduleDrawing();

    hero?.addEventListener(
      "pointermove",
      (event) => {
        if (
          !dial ||
          !finePointer.matches ||
          event.pointerType !== "mouse" ||
          !allowsMotion()
        )
          return;
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty("--light-x", `${(event.clientX - rect.left) / rect.width * 100}%`);
        hero.style.setProperty("--light-y", `${(event.clientY - rect.top) / rect.height * 100}%`);
        dial.style.setProperty(
          "--shift-x",
          `${((event.clientX - rect.left) / rect.width - 0.5) * 28}px`,
        );
        dial.style.setProperty(
          "--shift-y",
          `${((event.clientY - rect.top) / rect.height - 0.5) * 23}px`,
        );
      },
      { signal: listeners.signal },
    );
    hero?.addEventListener(
      "pointerleave",
      () => {
        hero.style.removeProperty("--light-x");
        hero.style.removeProperty("--light-y");
        dial?.style.removeProperty("--shift-x");
        dial?.style.removeProperty("--shift-y");
      },
      { signal: listeners.signal },
    );

    const floating = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries)
        target.toggleAttribute("data-in-view", isIntersecting);
    }, { threshold: 0.18 });
    if (hero) floating.observe(hero);
    for (const card of surface.querySelectorAll(".technology-card")) floating.observe(card);

    const visibility = new IntersectionObserver(
      (entries) => {
        let stagger = 0;
        for (const { isIntersecting, target, boundingClientRect } of entries) {
          if (!isIntersecting) {
            if (boundingClientRect.top >= window.innerHeight * 0.9)
              target.removeAttribute("data-revealed");
            continue;
          }
          if (motion.matches && !target.hasAttribute("data-revealed")) {
            const animation = target.animate(
              [
                { translate: "0 34px", opacity: 0.2 },
                { translate: "0 0", opacity: 1 },
              ],
              {
                duration: 580,
                delay: Math.min(stagger++ * 55, 165),
                easing: "cubic-bezier(.18,.72,.24,1)",
                fill: "backwards",
              },
            );
            animation.id = "portfolio-reveal";
          }
          target.setAttribute("data-revealed", "");
        }
      },
      { threshold: 0.15 },
    );
    for (const element of surface.querySelectorAll("[data-reveal]"))
      visibility.observe(element);

    const selections = new MutationObserver((records) => {
      scheduleDrawing();
      for (const { target } of records) {
        if (
          !(target instanceof HTMLElement) ||
          target.hidden ||
          !target.getClientRects().length
        )
          continue;
        if (
          target.matches(
            "[data-chapter-detail], [data-module-detail], [data-detail]",
          )
        )
          animateArrival(target, 8, 290);
        if (target.matches("main")) animateArrival(target, 9, 320);
      }
    });
    selections.observe(surface, {
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });

    return () => {
      listeners.abort();
      smoothScroll?.destroy();
      smoothScroll = undefined;
      cancelAnimationFrame(drawingFrame);
      layout.disconnect();
      floating.disconnect();
      visibility.disconnect();
      selections.disconnect();
    };
  }, [root]);
}

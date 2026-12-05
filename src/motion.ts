import { useEffect } from "react";
import type { RefObject } from "react";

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
    const cards = surface.querySelectorAll<HTMLElement>(".project-card");
    const marks = [...surface.querySelectorAll<SVGElement>(".section-mark")];
    const timeline = surface.querySelector(".scenario-timeline");
    const stops = Array.from(
      surface.querySelectorAll<HTMLElement>(".scenario-stage"),
      (stage) => ({ stage, dot: stage.querySelector(".scenario-dot") }),
    );
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let drawingFrame = 0;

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
        dial?.style.removeProperty("--shift-x");
        dial?.style.removeProperty("--shift-y");
      },
      { signal: listeners.signal },
    );

    for (const card of cards) {
      card.addEventListener(
        "pointermove",
        (event) => {
          if (
            !finePointer.matches ||
            event.pointerType !== "mouse" ||
            !allowsMotion()
          )
            return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        },
        { signal: listeners.signal },
      );
      card.addEventListener(
        "pointerleave",
        () => {
          card.style.removeProperty("--spot-x");
          card.style.removeProperty("--spot-y");
        },
        { signal: listeners.signal },
      );
      const panel = card.querySelector(".project-detail");
      const details = card.querySelector("details");
      details?.addEventListener(
        "toggle",
        () => {
          if (details.open && panel) animateArrival(panel, 7, 285);
        },
        { signal: listeners.signal },
      );
    }

    const visibility = new IntersectionObserver(
      (entries) => {
        let stagger = 0;
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          if (motion.matches) {
            target.animate(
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
          }
          visibility.unobserve(target);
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
      cancelAnimationFrame(drawingFrame);
      layout.disconnect();
      visibility.disconnect();
      selections.disconnect();
    };
  }, [root]);
}

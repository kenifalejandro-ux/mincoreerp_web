/**client/src/hooks/useScrollFx.ts
 * Hooks de scroll con GSAP ScrollTrigger, cableados al scroller del modal.
 *
 * IMPORTANTE: la web scrollea dentro del div interno del FullscreenModal, no en
 * `window`. Estos hooks leen ese elemento vía ScrollContainerContext y lo pasan
 * como `scroller`, para que los efectos disparen dentro del modal.
 */
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useScrollContainer } from "../context/ScrollContainerContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface RevealOptions {
  /** Selector de hijos a revelar en cascada. Si se omite, se anima el propio scope. */
  selector?: string;
  /** Desplazamiento vertical inicial (px). */
  y?: number;
  /** Desenfoque inicial (px). */
  blur?: number;
  stagger?: number;
  ease?: string;
  /** Inicio de la banda de scroll donde ocurre el reveal (sintaxis ScrollTrigger). */
  start?: string;
  /** Fin de la banda de scroll donde el reveal se completa. */
  end?: string;
  /** Suavizado del scrub (segundos de lag). */
  scrub?: number | boolean;
}

/**
 * Revela el scope (o sus hijos `selector`) con fade + subida + desenfoque
 * LIGADO AL SCROLL (scrub): la aparición avanza a medida que el usuario scrollea
 * por una banda cómoda, en vez de dispararse de golpe. Resultado: gradual, lento
 * y suave. Devuelve el ref para el contenedor.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(options: RevealOptions = {}) {
  const scope = useRef<T>(null);
  const container = useScrollContainer();
  const {
    selector,
    y = 24,
    blur = 6,
    stagger = 0.16,
    ease = "power1.out",
    start = "top 80%",
    end = "top 42%",
    scrub = 1,
  } = options;

  // Fuera del modal (container null) asumimos listo y scroller = window.
  const ready = container ? container.ready : true;
  const scroller = container?.scroller.current ?? undefined;

  useGSAP(
    () => {
      if (!ready) return;
      const targets = selector
        ? (gsap.utils.toArray(selector, scope.current) as HTMLElement[])
        : scope.current
          ? [scope.current]
          : [];
      if (!targets.length) return;

      if (prefersReducedMotion()) {
        gsap.set(targets, { autoAlpha: 1, clearProps: "all" });
        return;
      }

      gsap.fromTo(
        targets,
        { autoAlpha: 0, y, filter: `blur(${blur}px)` },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          ease,
          stagger,
          scrollTrigger: {
            trigger: scope.current,
            scroller,
            start,
            end,
            scrub,
          },
        }
      );
    },
    { scope, dependencies: [ready, scroller] }
  );

  return scope;
}

interface ParallaxOptions {
  /** Posición Y inicial (px) cuando el elemento entra por abajo. */
  from?: number;
  /** Posición Y final (px) cuando el elemento sale por arriba. */
  to?: number;
  /** Suavizado del scrub (segundos de lag). `true` = sin suavizado (sigue al instante). */
  scrub?: number | boolean;
}

/**
 * Parallax sutil ligado al progreso de scroll (scrub). Ideal para imágenes
 * dentro de un wrapper con overflow-hidden, o columnas que deben desplazarse
 * a distinta velocidad. Devuelve el ref para el elemento a mover.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(options: ParallaxOptions = {}) {
  const ref = useRef<T>(null);
  const container = useScrollContainer();
  // scrub con lag (1.1s) para que el desplazamiento se sienta suave y con inercia,
  // no pegado 1:1 al scroll (que es lo que lo hacía brusco).
  const { from = 40, to = -40, scrub = 1.1 } = options;

  const ready = container ? container.ready : true;
  const scroller = container?.scroller.current ?? undefined;

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion() || !ref.current) return;

      gsap.fromTo(
        ref.current,
        { y: from },
        {
          y: to,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            scroller,
            start: "top bottom",
            end: "bottom top",
            scrub,
          },
        }
      );
    },
    { scope: ref, dependencies: [ready, scroller] }
  );

  return ref;
}

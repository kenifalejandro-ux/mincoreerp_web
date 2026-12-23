/**client/src/components/ui/Reveal.tsx
 * Componentes reutilizables de scroll (GSAP), cableados al scroller del modal.
 *
 * <Reveal>   → aparición ligada al scroll (fade + subida + desenfoque).
 * <Parallax> → desplazamiento sutil con inercia al scrollear.
 *
 * Uso:
 *   <Reveal>...</Reveal>                     // revela el bloque
 *   <Reveal stagger>...</Reveal>             // revela los descendientes marcados
 *                                            //   con data-reveal-item en cascada
 *   <Parallax from={40} to={-40}>...</Parallax>
 */
import { type ReactNode } from "react";
import { useScrollReveal, useParallax } from "../../hooks/useScrollFx";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Revelar los descendientes marcados con data-reveal-item en cascada. */
  stagger?: boolean;
  y?: number;
  blur?: number;
  start?: string;
  end?: string;
}

export function Reveal({ children, className, stagger, y, blur, start, end }: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>({
    selector: stagger ? "[data-reveal-item]" : undefined,
    y,
    blur,
    start,
    end,
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  from?: number;
  to?: number;
}

export function Parallax({ children, className, from, to }: ParallaxProps) {
  const ref = useParallax<HTMLDivElement>({ from, to });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

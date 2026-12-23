/**client/src/context/ScrollContainerContext.tsx
 * Expone el elemento que realmente scrollea (el div interno del FullscreenModal)
 * para que los hooks de GSAP ScrollTrigger usen el `scroller` correcto y no `window`.
 *
 * `ready` indica que el panel del modal terminó su animación de entrada (escala
 * 0.35 → 1). Los efectos de scroll deben esperar a `ready` para medir posiciones
 * sobre el layout en escala final; si se crean durante el escalado, ScrollTrigger
 * calcula start/end incorrectos y los reveal se disparan antes de tiempo.
 */
import { createContext, useContext, useMemo, type ReactNode, type RefObject } from "react";

interface ScrollContainerValue {
  scroller: RefObject<HTMLElement | null>;
  ready: boolean;
}

const ScrollContainerContext = createContext<ScrollContainerValue | null>(null);

export function ScrollContainerProvider({
  scroller,
  ready,
  children,
}: {
  scroller: RefObject<HTMLElement | null>;
  ready: boolean;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ scroller, ready }), [scroller, ready]);
  return <ScrollContainerContext.Provider value={value}>{children}</ScrollContainerContext.Provider>;
}

/** Devuelve { scroller, ready } o null si estamos fuera del modal (scroll = window). */
export function useScrollContainer() {
  return useContext(ScrollContainerContext);
}

/**client/src/hooks/useFinePointer.ts
 * true solo en dispositivos con puntero fino + hover (mouse/trackpad).
 * En táctil (móvil/tablet) devuelve false para desactivar efectos de cursor.
 */
import { useEffect, useState } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

export function useFinePointer() {
  const [fine, setFine] = useState(
    () => typeof window !== "undefined" && window.matchMedia(QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setFine(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return fine;
}

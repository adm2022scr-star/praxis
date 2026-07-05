import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Sube al inicio de la página cada vez que cambia la ruta (salvo que haya un hash). */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // el HomePage se encarga de hacer scroll a la sección
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

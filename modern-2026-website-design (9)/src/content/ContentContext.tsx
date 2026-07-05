import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultHome, defaultAbout, defaultServices, defaultGeneral } from "./defaults";

export interface SiteContent {
  home: typeof defaultHome;
  about: typeof defaultAbout;
  services: typeof defaultServices;
  general: typeof defaultGeneral;
}

const defaultContent: SiteContent = {
  home: defaultHome,
  about: defaultAbout,
  services: defaultServices,
  general: defaultGeneral,
};

const ContentContext = createContext<SiteContent>(defaultContent);

export function useContent() {
  return useContext(ContentContext);
}

/**
 * Carga el contenido editable desde /content/*.json (que el panel /admin modifica).
 * Si algún archivo no existe o falla, usa los valores por defecto para que el sitio
 * nunca se rompa.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);

  useEffect(() => {
    let cancelled = false;

    async function loadOne<T>(file: string, fallback: T): Promise<T> {
      try {
        const res = await fetch(`/content/${file}.json`, { cache: "no-store" });
        if (!res.ok) return fallback;
        const data = await res.json();
        // combina el fallback con lo cargado, por si faltan campos
        return { ...fallback, ...data } as T;
      } catch {
        return fallback;
      }
    }

    (async () => {
      const [home, about, services, general] = await Promise.all([
        loadOne("home", defaultHome),
        loadOne("about", defaultAbout),
        loadOne("services", defaultServices),
        loadOne("general", defaultGeneral),
      ]);
      if (!cancelled) setContent({ home, about, services, general });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

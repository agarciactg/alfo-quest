"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Content } from "@/i18n/es";
import type { Locale } from "@/i18n/config";

// Contenido del idioma de la página. El layout (servidor) elige el paquete de su
// idioma y lo pasa aquí: al navegador solo llega el idioma que se está viendo.

interface ContentState {
  locale: Locale;
  content: Content;
}

const ContentContext = createContext<ContentState | null>(null);

export function ContentProvider({ locale, content, children }: ContentState & { children: ReactNode }) {
  return <ContentContext.Provider value={{ locale, content }}>{children}</ContentContext.Provider>;
}

function useContentState(): ContentState {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent debe usarse dentro de <ContentProvider>");
  return ctx;
}

/** Textos del idioma actual (misma forma en todos los idiomas). */
export const useContent = () => useContentState().content;

/** Idioma actual. */
export const useLocale = () => useContentState().locale;

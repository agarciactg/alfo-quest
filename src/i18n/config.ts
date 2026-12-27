// Idiomas del portafolio. Español en la raíz (/), inglés en /en y portugués
// de Brasil en /pt. Cada idioma se exporta como una página estática propia.

export const LOCALES = ["es", "en", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";

/** Idiomas con ruta propia (/en, /pt); el español vive en la raíz. */
export const PREFIXED_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE) as Exclude<Locale, "es">[];

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

/** Atributo <html lang> y hreflang. */
export const HTML_LANG: Record<Locale, string> = { es: "es", en: "en", pt: "pt-BR" };

/** Locale de Open Graph. */
export const OG_LOCALE: Record<Locale, string> = { es: "es_CO", en: "en_US", pt: "pt_BR" };

/** Etiqueta corta del selector y nombre del idioma en su propio idioma. */
export const LOCALE_LABEL: Record<Locale, { short: string; name: string }> = {
  es: { short: "ES", name: "Español" },
  en: { short: "EN", name: "English" },
  pt: { short: "PT", name: "Português" },
};

/** Ruta de la página de un idioma (con barra final: el sitio usa trailingSlash). */
export const localePath = (l: Locale) => (l === DEFAULT_LOCALE ? "/" : `/${l}/`);

/** Clave de localStorage con el idioma elegido a mano en el selector. */
export const LOCALE_STORAGE_KEY = "aq-lang";

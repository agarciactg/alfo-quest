"use client";

import { useContent, useLocale } from "@/context/ContentContext";
import { useGame } from "@/context/GameContext";
import { HTML_LANG, LOCALES, LOCALE_LABEL, LOCALE_STORAGE_KEY, localePath, type Locale } from "@/i18n/config";

// Selector de idioma. Cambiar de idioma carga la página de ese idioma (/, /en,
// /pt) en el mismo mundo en el que estaba el visitante, y recuerda la elección.
// - "hud": desplegable nativo compacto (en móvil abre el selector del sistema).
// - "menu": un botón por idioma, con su nombre, para el menú de pausa.

function useGoToLocale() {
  const g = useGame();
  const { worlds } = useContent();
  return (l: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, l);
    } catch {}
    const anchor = worlds[g.world]?.anchor;
    window.location.assign(localePath(l) + (anchor && g.world > 0 ? `#${anchor}` : ""));
  };
}

export function LanguageSwitcher({ variant }: { variant: "hud" | "menu" }) {
  const locale = useLocale();
  const { common } = useContent();
  const go = useGoToLocale();

  if (variant === "hud") {
    return (
      <label className="relative flex min-h-11 items-center">
        <span className="sr-only">{common.languageAria}</span>
        <select
          value={locale}
          onChange={(e) => go(e.target.value as Locale)}
          className="min-h-11 cursor-pointer appearance-none border-[3px] border-cream bg-panel py-2 pr-6 pl-2.5 font-pixel text-[10px] text-cream"
          style={{ boxShadow: "3px 3px 0 #000" }}
        >
          {LOCALES.map((l) => (
            <option key={l} value={l} lang={HTML_LANG[l]}>
              {LOCALE_LABEL[l].short}
            </option>
          ))}
        </select>
        <span aria-hidden="true" className="pointer-events-none absolute right-2 font-pixel text-[7px] text-cream">
          ▼
        </span>
      </label>
    );
  }

  return (
    <nav aria-label={common.languageAria} className="flex flex-wrap gap-2">
      {LOCALES.map((l) => {
        const current = l === locale;
        return (
          <a
            key={l}
            href={localePath(l)}
            hrefLang={HTML_LANG[l]}
            lang={HTML_LANG[l]}
            aria-current={current ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (!current) go(l);
            }}
            className="flex min-h-11 items-center gap-2 border-[3px] px-3 py-2 text-[15px] text-cream no-underline hover:text-gold"
            style={{ borderColor: current ? "#ffd23f" : "#3a4a7a" }}
          >
            <span className="font-pixel text-[9px] text-gold">{LOCALE_LABEL[l].short}</span> {LOCALE_LABEL[l].name}
          </a>
        );
      })}
    </nav>
  );
}

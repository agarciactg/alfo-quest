import type { Metadata } from "next";
import { StatusButton, StatusScreen, statusLangScript } from "@/components/status/StatusScreen";
import { getContent } from "@/i18n";
import { LOCALES, localePath } from "@/i18n/config";

// Página sin conexión. El service worker (/sw.js) la guarda al instalarse y la
// sirve cuando falla la red en una página que no estaba guardada. Reintenta
// sola con el evento `online` y ofrece seguir jugando si el juego ya está
// guardado en el dispositivo.

const titles = Object.fromEntries(LOCALES.map((l) => [l, getContent(l).statusPages.offline.docTitle])) as Record<(typeof LOCALES)[number], string>;

export const metadata: Metadata = {
  title: titles.es,
  robots: { index: false, follow: false },
};

/**
 * Reintentar: vuelve a la URL con la que llegó el visitante (la página puede
 * servirse en cualquier ruta). Si el juego de su idioma (o el español) está en
 * caché, muestra el enlace para jugar sin conexión.
 */
const OFFLINE_SCRIPT = `(function(){var from=/^\\/offline\\/?$/.test(location.pathname)?null:location.href;function retry(){if(from)location.replace(from);else location.reload()}document.addEventListener("click",function(e){var t=e.target;if(t&&t.closest&&t.closest("[data-action=retry]"))retry()});window.addEventListener("online",retry);if(!window.caches)return;var l=document.documentElement.getAttribute("data-l")||"es",homes=l==="es"?["/"]:["/"+l+"/","/"];(function next(i){if(i>=homes.length)return;caches.match(homes[i]).then(function(r){if(!r)return next(i+1);document.querySelectorAll("[data-resume]").forEach(function(el){if(el.tagName==="A")el.setAttribute("href",homes[i]);el.hidden=false})})})(0)})();`;

export default function OfflinePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: statusLangScript(titles) }} />
      {LOCALES.map((l) => {
        const t = getContent(l).statusPages.offline;
        return (
          <StatusScreen key={l} locale={l} kicker={t.kicker} title={t.title} text={t.text} scene="island">
            <StatusButton tone="gold" data-action="retry">
              ↻ {t.retry}
            </StatusButton>
            <p data-resume hidden className="max-w-[40ch] font-body text-sm leading-[1.6] text-muted-2">
              {t.resumeNote}
            </p>
            <a data-resume hidden href={localePath(l)} className="pixel-btn inline-flex min-h-11 items-center justify-center border-4 border-solid border-cream bg-panel px-4 py-3 text-[11px] leading-[1.5] text-cream">
              ▶ {t.resume}
            </a>
            <p role="status" className="font-pixel text-[9px] leading-[1.6] text-cyan" style={{ animation: "blink 1.6s steps(1) infinite" }}>
              {t.waiting}
            </p>
          </StatusScreen>
        );
      })}
      <script dangerouslySetInnerHTML={{ __html: OFFLINE_SCRIPT }} />
    </>
  );
}

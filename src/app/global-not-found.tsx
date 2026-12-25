import type { Metadata } from "next";
import { StatusButton, StatusScreen, statusLangScript } from "@/components/status/StatusScreen";
import { getContent } from "@/i18n";
import { LOCALES, localePath } from "@/i18n/config";
import { FONT_VARS } from "./fonts";
import { viewport } from "./shell";
import "./globals.css";

// 404 de todo el sitio (experimental.globalNotFound): el proyecto tiene varios
// layouts raíz, así que la 404 se pinta sola, con sus estilos y fuentes. Lleva
// los tres idiomas y un script elige el del visitante antes de pintar.

const titles = Object.fromEntries(LOCALES.map((l) => [l, getContent(l).statusPages.notFound.docTitle])) as Record<(typeof LOCALES)[number], string>;

export const metadata: Metadata = {
  title: titles.es,
  robots: { index: false, follow: true },
};
export { viewport };

export default function GlobalNotFound() {
  return (
    <html lang="es" className={FONT_VARS} suppressHydrationWarning>
      <body className="bg-ink font-body antialiased">
        <script dangerouslySetInnerHTML={{ __html: statusLangScript(titles) }} />
        {LOCALES.map((l) => {
          const t = getContent(l).statusPages.notFound;
          return (
            <StatusScreen key={l} locale={l} kicker={t.kicker} title={t.title} text={t.text} scene="lost">
              <div className="flex flex-col items-center gap-4 min-[420px]:flex-row">
                <StatusButton tone="gold" href={localePath(l)}>
                  ▶ {t.home}
                </StatusButton>
                <StatusButton tone="outline" href={`${localePath(l)}#nivel-07`}>
                  {t.projects}
                </StatusButton>
              </div>
            </StatusScreen>
          );
        })}
      </body>
    </html>
  );
}

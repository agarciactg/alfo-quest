import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ContentProvider } from "@/context/ContentContext";
import { GameProvider } from "@/context/GameContext";
import { DEFAULT_LOCALE, HTML_LANG, LOCALES, LOCALE_STORAGE_KEY, OG_LOCALE, PREFIXED_LOCALES, localePath, type Locale } from "@/i18n/config";
import { getContent } from "@/i18n";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { FONT_VARS } from "./fonts";
import "./globals.css";

// Carcasa común de las páginas de cada idioma: <html lang>, fuentes, metadatos
// y proveedores. La usan app/(es)/layout.tsx (/), app/en/layout.tsx y app/pt/layout.tsx.

export function buildMetadata(locale: Locale): Metadata {
  const { profile, seo } = getContent(locale);
  return {
    ...(seo.siteUrl
      ? {
          metadataBase: new URL(seo.siteUrl),
          alternates: {
            canonical: localePath(locale),
            languages: {
              ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], localePath(l)])),
              "x-default": localePath(DEFAULT_LOCALE),
            },
          },
        }
      : {}),
    title: seo.title,
    description: seo.description,
    applicationName: seo.title,
    authors: [{ name: profile.fullName, url: profile.contact.github.href }],
    creator: profile.fullName,
    keywords: [profile.fullName, profile.role, profile.city, ...seo.keywords, "Python", "FastAPI", "Django", "React", "Next.js", "TypeScript"],
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      title: seo.title,
      description: seo.description,
      siteName: seo.title,
    },
    twitter: {
      card: "summary",
      title: seo.title,
      description: seo.description,
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#070d1f",
  colorScheme: "dark",
};

/**
 * En la raíz (/), si el visitante eligió antes inglés o portugués en el selector,
 * lo lleva a su idioma antes de pintar (conserva el #mundo).
 */
const REMEMBERED_LOCALE_SCRIPT = `try{var l=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(${JSON.stringify(PREFIXED_LOCALES)}.indexOf(l)>-1)location.replace("/"+l+"/"+location.hash)}catch(e){}`;

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={HTML_LANG[locale]} className={FONT_VARS}>
      <body className="font-body antialiased">
        {locale === DEFAULT_LOCALE && <script dangerouslySetInnerHTML={{ __html: REMEMBERED_LOCALE_SCRIPT }} />}
        <ContentProvider locale={locale} content={getContent(locale)}>
          <GameProvider>{children}</GameProvider>
        </ContentProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}

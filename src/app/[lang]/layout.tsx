import { notFound } from "next/navigation";
import { PREFIXED_LOCALES, isLocale } from "@/i18n/config";
import { RootShell, buildMetadata, viewport } from "../shell";

// Inglés (/en) y portugués de Brasil (/pt): una página estática por idioma.
export const dynamicParams = false;
export const generateStaticParams = () => PREFIXED_LOCALES.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return isLocale(lang) ? buildMetadata(lang) : {};
}
export { viewport };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang) || lang === "es") notFound();
  return <RootShell locale={lang}>{children}</RootShell>;
}

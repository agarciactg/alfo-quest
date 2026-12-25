import type { Locale } from "./config";
import { en } from "./en";
import { es, type Content } from "./es";
import { pt } from "./pt";

// Solo se usa en el servidor (layouts y metadatos): cada página recibe el
// paquete de su idioma y lo pasa al cliente por <ContentProvider>.
const CONTENT: Record<Locale, Content> = { es, en, pt };

export const getContent = (locale: Locale): Content => CONTENT[locale];

// Enlaces externos (GitHub, LinkedIn…): siempre en una pestaña nueva para no
// sacar al visitante del juego. mailto:, anclas (#nivel-0x) y la descarga del
// CV se quedan como están.

export const NEW_TAB_NOTE = " (se abre en una pestaña nueva)";

export const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** Props de <a> para un enlace: target/rel solo si es externo. */
export const linkProps = (href: string) =>
  isExternal(href) ? ({ href, target: "_blank", rel: "noopener noreferrer" } as const) : ({ href } as const);

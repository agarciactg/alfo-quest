// Enlaces externos (GitHub, LinkedIn…): siempre en una pestaña nueva para no
// sacar al visitante del juego. mailto:, anclas (#nivel-0x) y la descarga del
// CV se quedan como están.

// La nota para lectores de pantalla ("se abre en una pestaña nueva") está en el
// contenido de cada idioma: content.common.newTabNote.

export const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** Props de <a> para un enlace: target/rel solo si es externo. */
export const linkProps = (href: string) =>
  isExternal(href) ? ({ href, target: "_blank", rel: "noopener noreferrer" } as const) : ({ href } as const);

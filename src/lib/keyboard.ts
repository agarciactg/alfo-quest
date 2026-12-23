// Utilidades para los minijuegos con teclado (mundos 00, 01…).

/** ¿El evento viene de un campo donde el usuario está escribiendo? */
export const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));

/**
 * ¿Puede un minijuego usar esta tecla? No si hay modificadores (atajos del
 * navegador), si se está escribiendo en un campo o si hay un diálogo abierto.
 */
export const canUseGameKey = (e: KeyboardEvent) =>
  !e.altKey && !e.ctrlKey && !e.metaKey && !isTyping(e.target) && !document.querySelector("dialog[open]");

"use client";

import { useContent } from "@/context/ContentContext";

// Primer elemento enfocable: salta el HUD y lleva el foco al juego (<main>).
// Oculto hasta que recibe el foco con el teclado.
export function SkipLink() {
  const { common } = useContent();
  return (
    <a
      href="#contenido"
      className="pixel-btn fixed top-2 left-2 z-[200] -translate-y-[200%] border-4 border-solid border-black bg-gold px-4 py-3 font-pixel text-[11px] text-ink focus:translate-y-0"
    >
      {common.skipToContent}
    </a>
  );
}

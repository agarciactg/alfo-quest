"use client";

import { ScrollTrigger, useGSAP } from "@/lib/gsap";

// Sigue el mundo visible con ScrollTrigger: cada <section data-world="n"> se
// activa cuando cruza la banda del 40–45 % del viewport (equivale al
// rootMargin "-40% 0px -55% 0px" del IntersectionObserver de la referencia).
// No anima nada, así que funciona igual con movimiento reducido.

export function useWorldTracker(onWorld: (index: number) => void) {
  useGSAP(
    () => {
      const sections = document.querySelectorAll<HTMLElement>("[data-world]");
      sections.forEach((el) => {
        const index = Number(el.dataset.world);
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) onWorld(index);
          },
        });
      });
      // Los mundos cambian de alto al cargar fuentes/imágenes y al abrir paneles
      // (detalle de una misión, destino del viaje…): se recalculan las posiciones
      // cuando cambia el alto del documento.
      let timer: ReturnType<typeof setTimeout> | undefined;
      let lastHeight = document.body.scrollHeight;
      const ro = new ResizeObserver(() => {
        const h = document.body.scrollHeight;
        if (h === lastHeight) return;
        lastHeight = h;
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 120);
      });
      ro.observe(document.body);
      return () => {
        ro.disconnect();
        clearTimeout(timer);
      };
    },
    { dependencies: [onWorld] },
  );
}

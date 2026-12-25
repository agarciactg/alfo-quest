"use client";

import { useSyncExternalStore } from "react";
import { PixelButton } from "@/components/ui/PixelButton";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";

// Botón lateral fijo para volver a la pantalla de inicio. Aparece al dejar atrás
// el mundo 00. El desplazamiento suave lo pone el CSS (scroll-behavior), que ya
// se desactiva con prefers-reduced-motion.

const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  window.addEventListener("resize", cb);
  return () => {
    window.removeEventListener("scroll", cb);
    window.removeEventListener("resize", cb);
  };
};
const pastStart = () => window.scrollY > window.innerHeight * 0.8;

export function BackToTop() {
  const { backToTopUi } = useContent();
  const g = useGame();
  const visible = useSyncExternalStore(subscribe, pastStart, () => false);

  if (!visible) return null;

  return (
    <PixelButton
      href={`#${backToTopUi.anchor}`}
      onClick={() => g.sfx("click")}
      aria-label={backToTopUi.aria}
      tone="gold"
      size="sm"
      shadow="md"
      className="fixed right-4 bottom-5 z-[80] min-w-11 sm:right-6 sm:bottom-8"
      style={{ animation: "pop .25s steps(3)" }}
    >
      {backToTopUi.label}
    </PixelButton>
  );
}

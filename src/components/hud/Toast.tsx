"use client";

import { Sprite } from "@/components/ui/Sprite";
import { useGame } from "@/context/GameContext";

// Aviso de logro / secreto. La región role="status" está siempre montada para
// que los lectores de pantalla anuncien el contenido cuando aparece.

export function Toast() {
  const { toast } = useGame();

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[90] w-max max-w-[calc(100%-40px)] -translate-x-1/2">
      {toast && (
        <div
          className="flex items-center gap-3.5 border-4 border-gold bg-ink px-[18px] py-3.5"
          style={{ boxShadow: "6px 6px 0 #000", animation: "pop .25s steps(3)" }}
        >
          <Sprite name="star" scale={3} className="shrink-0" eager />
          <div className="flex flex-col gap-1.5">
            <span className="font-pixel text-[9px] text-green">{toast.title}</span>
            <span className="font-pixel text-[11px] leading-[1.5] text-gold">{toast.name}</span>
          </div>
        </div>
      )}
    </div>
  );
}

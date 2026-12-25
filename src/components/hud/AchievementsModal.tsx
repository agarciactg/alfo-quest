"use client";

import { PixelDialog } from "@/components/ui/PixelDialog";
import { Sprite } from "@/components/ui/Sprite";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";

// Modal de logros: los 8 logros (encendidos/apagados) y el secreto de la luna.

export function AchievementsModal() {
  const { achievements, secret, achievementsUi } = useContent();
  const g = useGame();

  return (
    <PixelDialog
      open={g.panel === "logros"}
      onClose={g.closePanel}
      label={achievementsUi.dialogAria}
      title={`${achievementsUi.title} ${g.badgeCount}/${g.badgeTotal}`}
      closeLabel={achievementsUi.closeLabel}
      borderColor="#ffd23f"
      maxWidth={760}
    >
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-2.5 p-0">
        {achievements.map((a) => {
          const on = g.hasBadge(a.id);
          return (
            <li
              key={a.id}
              className="flex items-center gap-3 border-[3px] p-3"
              style={{ borderColor: on ? "#ffd23f" : "#3a4a66", background: on ? "#1c2550" : "#0a1028" }}
            >
              <Sprite name={on ? "star" : "star_off"} scale={3} className="shrink-0" />
              <div className="flex min-w-0 flex-col gap-1.5">
                <span className="font-pixel text-[10px] leading-[1.5]" style={{ color: on ? "#ffd23f" : "#8a96b8" }}>
                  {a.name}
                  <span className="sr-only">{on ? " (desbloqueado)" : " (bloqueado)"}</span>
                </span>
                <span className="text-sm leading-[1.4] text-muted">{a.text}</span>
              </div>
            </li>
          );
        })}
      </ul>
      {g.secretFound && <p className="m-0 font-pixel text-[9px] leading-[1.8] text-[#ff8fbd]">{secret.modalText}</p>}
    </PixelDialog>
  );
}

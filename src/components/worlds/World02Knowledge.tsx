"use client";

import { useState, type CSSProperties } from "react";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { DEFAULT_SKILL_ID, skills } from "@/data/skills";
import { knowledgeWorld, worlds } from "@/data/worlds";
import { starField } from "@/lib/scenery";
import { SKILL_KIND_SPRITE } from "@/lib/sprites";

// NIVEL 02 · KNOWLEDGE UNLOCKED — inventario (referencia: sección #nivel-02).
// Seleccionar un objeto muestra su detalle; el título → KNOWLEDGE UNLOCKED.

const world = worlds[2];
const STARS = starField(202, 26, 75);

export function World02Knowledge() {
  const g = useGame();
  const [selId, setSelId] = useState(DEFAULT_SKILL_ID);
  const sel = skills.find((s) => s.id === selId) ?? skills[0];

  const pick = (id: string) => {
    const it = skills.find((s) => s.id === id);
    if (!it) return;
    setSelId(id);
    g.sfx(it.kind === "chest" ? "click" : "coin");
    if (it.unlocks) g.unlock(it.unlocks);
  };

  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative overflow-hidden px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div aria-hidden="true" className="absolute inset-0">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="absolute"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, background: s.color, animation: s.animation }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex max-w-[1320px] flex-col gap-8">
        <WorldHeader world={world} introColor="#d8cff5" />

        <div className="flex flex-wrap items-start gap-7">
          {/* Inventario */}
          <PixelPanel className="flex-[999_1_560px] p-[18px]">
            <p id="inv-title" className="m-0 mb-3.5 font-pixel text-[11px] text-gold">
              {knowledgeWorld.inventoryTitle}
            </p>
            <ul aria-labelledby="inv-title" className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3 p-0">
              {skills.map((it) => {
                const on = it.id === sel.id;
                return (
                  <li key={it.id} className="flex">
                    <button
                      type="button"
                      onClick={() => pick(it.id)}
                      aria-pressed={on}
                      aria-controls="inv-detail"
                      className="pixel-btn flex min-h-32 w-full flex-col items-center justify-between gap-2.5 px-2 py-3.5 text-center text-[9px] leading-[1.6] text-cream"
                      style={
                        {
                          background: on ? "#2a356c" : "#121a3a",
                          border: `4px solid ${on ? "#ffd23f" : it.kind === "chest" ? "#3a4a66" : "#5a6aa0"}`,
                          "--btn-shadow": "none",
                        } as CSSProperties
                      }
                    >
                      <Sprite name={SKILL_KIND_SPRITE[it.kind]} scale={4} />
                      <span>{it.short}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </PixelPanel>

          {/* Detalle del objeto */}
          <PixelPanel
            key={sel.id}
            id="inv-detail"
            tone="cream"
            aria-live="polite"
            className="flex flex-[1_1_320px] flex-col gap-3 p-5"
            style={{ animation: "pop .25s steps(3)" }}
          >
            <p className="m-0 font-pixel text-[10px]" style={{ color: "#8a2a6a" }}>
              {knowledgeWorld.selectedTitle}
            </p>
            <p className="m-0 font-title text-[28px] leading-[1.15] font-bold">{sel.name}</p>
            <p className="m-0 font-pixel text-[9px] leading-[1.6]" style={{ color: "#1f4fa8" }}>
              {sel.type}
            </p>
            <p className="m-0 text-base leading-[1.55]">{sel.desc}</p>
          </PixelPanel>
        </div>
      </div>
    </section>
  );
}

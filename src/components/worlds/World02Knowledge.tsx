"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { DEFAULT_SKILL_ID } from "@/data/skills";
import { starField } from "@/lib/scenery";
import { skillSprite } from "@/lib/sprites";

// NIVEL 02 · KNOWLEDGE UNLOCKED — inventario tipo menú de RPG (referencia: #nivel-02).
// - Clic/toque o, con el foco en el inventario, flechas ◀ ▶ ▲ ▼ (Inicio/Fin):
//   el cursor se mueve y el detalle cambia al instante. Tabindex itinerante: el
//   inventario es una sola parada de Tab y las flechas no roban el scroll fuera de él.
// - "NEW" en los objetos sin examinar y contador; el cofre tiembla.
// - El título → KNOWLEDGE UNLOCKED.

const STARS = starField(202, 26, 75);

export function World02Knowledge() {
  const { worlds, knowledgeWorld: kw, skills } = useContent();
  const world = worlds[2];
  const EXAMINABLE = skills.filter((s) => s.kind !== "chest").length;
  const g = useGame();
  const [selId, setSelId] = useState(DEFAULT_SKILL_ID);
  const [seen, setSeen] = useState<readonly string[]>([]);
  const [shakes, setShakes] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sel = skills.find((s) => s.id === selId) ?? skills[0];
  const selIndex = skills.indexOf(sel);
  const examined = seen.length;

  const pick = (index: number, focus = false) => {
    const it = skills[index];
    if (!it) return;
    setSelId(it.id);
    if (focus) itemRefs.current[index]?.focus();
    if (it.kind === "chest") {
      setShakes((n) => n + 1);
      g.sfx("click");
      return;
    }
    const isNew = !seen.includes(it.id);
    if (isNew) setSeen((s) => [...s, it.id]);
    g.sfx(isNew ? "coin" : "step");
    if (it.unlocks) g.unlock(it.unlocks);
  };

  /** Columnas reales de la rejilla (auto-fill): objetos en la misma fila que el primero. */
  const columns = () => {
    const top = itemRefs.current[0]?.getBoundingClientRect().top ?? 0;
    return Math.max(1, itemRefs.current.filter((el) => el && Math.abs(el.getBoundingClientRect().top - top) < 2).length);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const last = skills.length - 1;
    const cols = columns();
    const moves: Record<string, number> = {
      ArrowRight: selIndex + 1,
      ArrowLeft: selIndex - 1,
      ArrowDown: selIndex + cols,
      ArrowUp: selIndex - cols,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = moves[e.key];
    if (next < 0 || next > last || next === selIndex) return;
    pick(next, true);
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
        <div className="flex flex-col gap-3">
          <WorldHeader world={world} introColor="#d8cff5" />
          <p className="m-0 hidden items-center gap-2.5 font-pixel text-[9px] text-[#ff8fbd] pointer-fine:flex">
            <span>{kw.controlsLabel}</span>
            <span className="border-[3px] border-black bg-cream px-2 py-1.5 text-ink">{kw.controlsHint}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-start gap-7">
          {/* Inventario */}
          <PixelPanel className="flex-[999_1_560px] p-[18px]">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
              <p id="inv-title" className="m-0 font-pixel text-[11px] text-gold">
                {kw.inventoryTitle}
              </p>
              <p className="m-0 flex items-center gap-2.5 font-pixel text-[9px] text-cream" aria-live="polite">
                {examined >= EXAMINABLE ? (
                  <span className="text-green" style={{ animation: "pop .3s steps(3)" }}>
                    {kw.completeLabel}
                  </span>
                ) : (
                  <span>{`${kw.examinedLabel} ${examined}/${EXAMINABLE}`}</span>
                )}
                <span aria-hidden="true" className="block h-2.5 w-20 border-2 border-cream bg-ink">
                  <span className="block h-full bg-gold" style={{ width: `${(examined / EXAMINABLE) * 100}%` }} />
                </span>
              </p>
            </div>
            <ul
              aria-labelledby="inv-title"
              onKeyDown={onKeyDown}
              className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3 p-0"
            >
              {skills.map((it, i) => {
                const on = it.id === sel.id;
                const isNew = it.kind !== "chest" && !seen.includes(it.id);
                return (
                  <li key={it.id} className="relative flex">
                    {on && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -left-2 z-[1] -translate-y-1/2 font-pixel text-sm text-gold"
                        style={{ animation: "blink .8s steps(1) infinite", textShadow: "2px 2px 0 #000" }}
                      >
                        ▶
                      </span>
                    )}
                    <button
                      ref={(el) => {
                        itemRefs.current[i] = el;
                      }}
                      type="button"
                      tabIndex={on ? 0 : -1}
                      onClick={() => pick(i)}
                      aria-pressed={on}
                      aria-controls="inv-detail"
                      className="pixel-btn relative flex min-h-32 w-full flex-col items-center justify-between gap-2.5 px-2 py-3.5 text-center text-[9px] leading-[1.6] text-cream"
                      style={
                        {
                          background: on ? "#2a356c" : "#121a3a",
                          border: `4px solid ${on ? "#ffd23f" : it.kind === "chest" ? "#3a4a66" : "#5a6aa0"}`,
                          "--btn-shadow": "none",
                        } as CSSProperties
                      }
                    >
                      {isNew && (
                        <span
                          aria-hidden="true"
                          className="absolute top-1 right-1 bg-pink px-1 py-0.5 font-pixel text-[7px] leading-none text-ink"
                        >
                          {kw.newBadge}
                        </span>
                      )}
                      <span
                        key={it.kind === "chest" ? shakes : undefined}
                        className="block"
                        style={it.kind === "chest" && shakes ? { animation: "shake .3s steps(4)" } : undefined}
                      >
                        <Sprite name={skillSprite(it)} scale={it.logo ? 3 : 4} />
                      </span>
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
              {kw.selectedTitle}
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

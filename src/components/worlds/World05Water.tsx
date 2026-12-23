"use client";

import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { waterWorld, worlds } from "@/data/worlds";
import type { SpriteScale } from "@/lib/sprites";
import { BUBBLES } from "@/lib/waterScenery";

// NIVEL 05 · THE WATER WORLD — escena submarina (referencia: sección #nivel-05).
// Rayos de luz, burbujas, peces, algas y coral en CSS; el pez dorado da WATER EXPLORER.

const world = worlds[5];

/** Peces de fondo: [top, escala, duración, retraso] de la referencia. */
const FISH: { top: string; scale: SpriteScale; dur: number; delay: number }[] = [
  { top: "18%", scale: 4, dur: 22, delay: 0 },
  { top: "30%", scale: 3, dur: 30, delay: 6 },
  { top: "62%", scale: 5, dur: 26, delay: 3 },
  { top: "72%", scale: 3, dur: 34, delay: 12 },
];

const RAYS = [
  { left: "12%", width: 90, alpha: 0.5, fade: "70%", anim: "rays 5s steps(6) infinite" },
  { left: "42%", width: 60, alpha: 0.45, fade: "60%", anim: "rays 6s steps(6) 1s infinite" },
  { left: "74%", width: 110, alpha: 0.4, fade: "65%", anim: "rays 7s steps(6) 2s infinite" },
];

export function World05Water() {
  const g = useGame();

  const catchFish = () => {
    g.sfx("bubble");
    g.unlock("water");
  };

  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative overflow-hidden pb-[190px]"
      style={{ background: world.background }}
    >
      {/* Superficie con la tabla de paddle */}
      <div
        aria-hidden="true"
        className="relative h-16"
        style={{ background: "linear-gradient(#8fe3ff 0 40%, #4fd0f0 40% 100%)", borderBottom: "6px solid #e6fbff" }}
      >
        <div className="absolute bottom-[-2px] left-[62%] h-3.5 w-[180px] border-[3px] border-blue bg-[#15151c]" />
        <div className="absolute bottom-2.5 left-[calc(62%+86px)] h-[60px] w-1 bg-[#15151c]" style={{ transform: "rotate(18deg)" }} />
      </div>

      {/* Fondo submarino */}
      <div aria-hidden="true" className="absolute inset-x-0 top-16 bottom-0">
        {RAYS.map((r) => (
          <div
            key={r.left}
            className="absolute top-0 h-full"
            style={{
              left: r.left,
              width: r.width,
              background: `linear-gradient(rgba(255,255,255,${r.alpha}), transparent ${r.fade})`,
              transform: "skewX(-14deg)",
              animation: r.anim,
            }}
          />
        ))}

        <div className="motion-only">
          {BUBBLES.map((b, i) => (
            <span
              key={i}
              className="absolute bottom-[-20px] border-2"
              style={{
                left: b.left,
                width: b.size,
                height: b.size,
                borderColor: "rgba(220,250,255,.75)",
                background: "rgba(255,255,255,.15)",
                animation: `rise ${b.dur}s linear ${b.delay}s infinite`,
              }}
            />
          ))}
        </div>

        {FISH.map((f) => (
          <div
            key={f.top}
            className="absolute left-0"
            style={{ top: f.top, animation: `swimx ${f.dur}s linear ${f.delay}s infinite` }}
          >
            <Sprite name="fish" scale={f.scale} />
          </div>
        ))}

        {/* Algas */}
        <div
          className="absolute bottom-0 left-[4%] h-[120px] w-4 origin-bottom bg-[#1f9a4a]"
          style={{ animation: "sway 3s steps(4) infinite", boxShadow: "16px 30px 0 #2fb85a" }}
        />
        <div className="absolute bottom-0 left-[22%] h-[90px] w-4 origin-bottom bg-[#1f9a4a]" style={{ animation: "sway 3.6s steps(4) infinite" }} />
        <div
          className="absolute right-[10%] bottom-0 h-[140px] w-4 origin-bottom bg-[#1f9a4a]"
          style={{ animation: "sway 3.2s steps(4) infinite", boxShadow: "-18px 40px 0 #2fb85a" }}
        />

        {/* Arena y coral */}
        <div className="absolute inset-x-0 bottom-0 h-10" style={{ background: "repeating-linear-gradient(90deg, #d8b878 0 24px, #c9a464 24px 26px)" }} />
        <div
          className="absolute bottom-10 left-[34%] h-9 w-[60px] bg-pink"
          style={{ boxShadow: "18px -20px 0 -6px #ff7a59, -16px -14px 0 -8px #ff8fbd" }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1320px] flex-col gap-[30px] px-6 pt-16">
        <WorldHeader world={world} introColor="#f7f3e3" titleShadow="5px 5px 0 #04203f" className="[&>p:first-child]:[text-shadow:2px_2px_0_#000] [&>p:last-child]:max-w-[640px] [&>p:last-child]:[text-shadow:2px_2px_0_#04203f]" />

        {/* Carril: Andrés nadando y el pez dorado */}
        <div className="relative h-[150px]">
          <div className="absolute top-[30px] left-0" style={{ animation: "swimx 16s linear infinite" }}>
            <AnimatedSprite sheet="andres-swim" scale={5} alt={waterWorld.swimmerAlt} />
          </div>
          <button
            type="button"
            onClick={catchFish}
            aria-label={waterWorld.fishLabel}
            className="absolute top-5 right-[8%] cursor-pointer border-0 bg-transparent p-1.5"
            style={{ animation: "bob 1.2s steps(3) infinite" }}
          >
            <Sprite name="fish2" scale={6} />
          </button>
        </div>

        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
          {waterWorld.cards.map((c) => (
            <div
              key={c.title}
              className="flex flex-col gap-2 border-4 p-[18px] text-cream"
              style={{ background: "rgba(7,13,31,.78)", borderColor: "#e6fbff", boxShadow: "6px 6px 0 #04203f" }}
            >
              <p className="m-0 font-pixel text-[10px] text-[#8fe3ff]">{c.title}</p>
              <p className="m-0 text-base leading-normal">{c.text}</p>
            </div>
          ))}
        </div>

        <p className="m-0 font-pixel text-[9px] leading-[1.8] text-[#e6fbff]">{waterWorld.hint}</p>
      </div>
    </section>
  );
}

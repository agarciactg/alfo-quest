"use client";

import { useState } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { confetti } from "@/lib/scenery";
import type { SpriteScale } from "@/lib/sprites";

// NIVEL 04 · THE CHALLENGER — Torre del Reloj, muralla y meta (referencia:
// sección #nivel-04). Cruzar la meta → confeti + celebración + FINISH LINE.

const CLOUDS: SpriteScale[] = [4, 3, 4];
const CONFETTI = confetti(404, 40);

export function World04Challenger() {
  const { worlds, challengerWorld } = useContent();
  const world = worlds[4];
  const g = useGame();
  const [finished, setFinished] = useState(false);

  const crossFinish = () => {
    const f = !finished;
    setFinished(f);
    if (f) g.unlock("finish");
    else g.sfx("click");
  };

  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <WorldHeader world={world} introColor="#f2d4cf" className="flex-[1_1_480px]" />
          <PixelButton tone="gold" size="lg" shadow="lg" onClick={crossFinish} aria-pressed={finished}>
            {finished ? challengerWorld.againLabel : challengerWorld.crossLabel}
          </PixelButton>
        </div>

        {/* Escena */}
        <div
          className="relative h-[420px] overflow-hidden border-4 border-black"
          style={{ background: "linear-gradient(#2f7fe0 0 45%, #5aa0f0 45% 62%, #8cc4ff 62% 100%)", boxShadow: "8px 8px 0 #000" }}
        >
          <div aria-hidden="true" className="absolute top-[30px] left-0 flex w-[200%] items-start gap-[460px]" style={{ animation: "drift 80s linear infinite" }}>
            {CLOUDS.map((sc, i) => (
              <Sprite key={i} name="cloud" scale={sc} />
            ))}
          </div>

          <div className="tower-sm absolute bottom-24 left-[6%]">
            <Sprite name="tower" scale={6} alt={challengerWorld.towerAlt} />
          </div>

          {/* Muralla y suelo */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-24 h-[60px]"
            style={{
              background: "repeating-linear-gradient(90deg, #c9ae86 0 40px, #b39670 40px 42px), #c9ae86",
              borderTop: "8px solid #9c8466",
              boxShadow: "inset 0 -6px 0 #9c8466",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24"
            style={{ background: "repeating-linear-gradient(90deg, #d8c3a0 0 30px, #cdb690 30px 32px)", borderTop: "6px solid #a88f68" }}
          />

          {/* Arco de meta */}
          <div aria-hidden="true" className="arch-sm absolute right-[8%] bottom-10 flex h-[230px] w-[190px] flex-col">
            <div
              className="flex h-11 items-center justify-center border-4 border-black"
              style={{ background: "repeating-conic-gradient(#000 0 25%, #fff 0 50%) 0 0 / 20px 20px" }}
            >
              <span className="border-[3px] border-black px-2 py-1 font-pixel text-xs text-white" style={{ background: "#cf3620" }}>
                {challengerWorld.finishSign}
              </span>
            </div>
            <div className="flex flex-1 justify-between">
              <span className="w-3 border-[3px] border-black bg-cream" />
              <span className="w-3 border-[3px] border-black bg-cream" />
            </div>
          </div>

          {!finished && (
            <div className="absolute bottom-6 left-0" style={{ animation: "runx 7s linear infinite" }}>
              <AnimatedSprite sheet="andres-run" scale={5} alt={challengerWorld.runnerAlt} />
            </div>
          )}

          {finished && (
            <>
              <div aria-hidden="true" className="motion-only absolute inset-0 overflow-hidden">
                {CONFETTI.map((c, i) => (
                  <span key={i} className="absolute top-0 size-2" style={{ left: c.left, background: c.color, animation: c.animation }} />
                ))}
              </div>
              <div className="absolute right-[calc(8%+50px)] bottom-6" style={{ animation: "bob .6s steps(2) infinite" }}>
                <Sprite name="runner_up" scale={5} alt={challengerWorld.celebrateAlt} />
              </div>
              <div
                className="absolute top-9 left-1/2 border-4 border-gold bg-ink px-4 py-3 font-pixel text-xs whitespace-nowrap text-gold"
                style={{ transform: "translateX(-50%)" }}
              >
                <span className="block" style={{ animation: "pop .3s steps(3)" }}>
                  {challengerWorld.finishBanner}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Medallas + frase */}
        <div className="flex flex-wrap items-stretch gap-[22px]">
          {challengerWorld.medals.map((m) => (
            <PixelPanel key={m.title} borderColor="#ffd23f" className="flex flex-[1_1_300px] items-center gap-[18px] p-5">
              <Sprite name={m.sprite} scale={6} alt={m.alt} className="shrink-0" />
              <div className="flex min-w-0 flex-col gap-2">
                <p className="m-0 font-pixel text-[9px] text-green">{m.badge}</p>
                <p className="m-0 font-title text-[26px] leading-[1.1] font-bold">{m.title}</p>
                <p className="m-0 text-[15px] text-muted">{m.detail}</p>
              </div>
            </PixelPanel>
          ))}
          <PixelPanel tone="gold" className="flex flex-[1_1_300px] flex-col justify-center gap-2.5 p-5">
            <p className="m-0 font-title text-2xl leading-[1.25] font-bold">{challengerWorld.quote}</p>
            <p className="m-0 font-pixel text-[9px] leading-[1.8]">{challengerWorld.values}</p>
          </PixelPanel>
        </div>
      </div>
    </section>
  );
}

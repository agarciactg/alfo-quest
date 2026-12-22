"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { riderWorld, worlds } from "@/data/worlds";
import { MOTION_QUERIES, gsap, useGSAP } from "@/lib/gsap";
import { HILLS, MOUNTAINS, type TerrainLayer } from "@/lib/riderTerrain";
import type { SpriteScale } from "@/lib/sprites";

// NIVEL 03 · THE RIDER — carretera con parallax (referencia: sección #nivel-03).
// Encender la moto reanuda el parallax (GSAP), el sonido y desbloquea
// ROAD EXPLORER; apagarla lo pausa. Con movimiento reducido no hay bucles.

const world = worlds[3];
const CLOUDS: SpriteScale[] = [4, 3, 5, 4];
/** Duración de una vuelta completa (-50 % del ancho) por capa, como en la referencia. */
const SPEEDS = { clouds: 60, mountains: 40, hills: 18, front: 10 } as const;
/** Las rayas de la carretera recorren 120 px en 0,35 s. */
const ROAD_PERIOD = 0.35;
const ROAD_SHIFT = 120;
/** Ciclo de atardecer (24 s en la referencia, ida y vuelta). */
const DUSK_HALF = 12;

function Terrain({ layer }: { layer: TerrainLayer }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={layer.viewBox}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className="block h-full w-full"
    >
      {layer.polygons.map((p, i) => (
        <polygon key={i} fill={p.fill} points={p.points} />
      ))}
    </svg>
  );
}

function TurnSign({ withArrow }: { withArrow: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex size-9 rotate-45 items-center justify-center border-4 border-black" style={{ background: "#ffc400" }}>
        {withArrow && <span className="-rotate-45 font-pixel text-xs text-black">{riderWorld.signTurn}</span>}
      </div>
      <div className="h-[50px] w-1.5" style={{ background: "#6a6a74" }} />
    </div>
  );
}

function Rock({ shadow }: { shadow: boolean }) {
  return (
    <div
      className="h-[60px] w-[70px]"
      style={{ background: "#e8562c", boxShadow: shadow ? "0 0 0 6px #ff7a1a, 0 22px 0 -16px #7a4a24" : "0 0 0 6px #ff7a1a" }}
    />
  );
}

export function World03Rider() {
  const g = useGame();
  const [riding, setRiding] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const playState = riding ? "running" : "paused";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motionOk, () => {
        const t = gsap.timeline({ paused: true });
        const loop = (sel: string, duration: number) =>
          t.to(sel, { xPercent: -50, duration, ease: "none", repeat: -1 }, 0);
        loop("[data-layer='clouds']", SPEEDS.clouds);
        loop("[data-layer='mountains']", SPEEDS.mountains);
        loop("[data-layer='hills']", SPEEDS.hills);
        loop("[data-layer='front']", SPEEDS.front);
        t.to("[data-layer='road']", { x: -ROAD_SHIFT, duration: ROAD_PERIOD, ease: "none", repeat: -1 }, 0);
        t.to("[data-layer='dusk']", { opacity: 1, duration: DUSK_HALF, ease: "none", repeat: -1, yoyo: true }, 0);
        tl.current = t;
        return () => {
          tl.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: scene },
  );

  // La moto enciende/apaga todo el parallax.
  useEffect(() => {
    tl.current?.paused(!riding);
  }, [riding]);

  const toggleRide = () => {
    const on = !riding;
    setRiding(on);
    if (on) {
      g.sfx("moto");
      g.unlock("road");
    } else g.sfx("click");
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
          <WorldHeader world={world} introColor="#cfe8dc" className="flex-[1_1_480px]" />
          <PixelButton tone={riding ? "red" : "moto"} size="lg" shadow="lg" onClick={toggleRide} aria-pressed={riding} fg="#070d1f">
            {riding ? riderWorld.stopLabel : riderWorld.startLabel}
          </PixelButton>
        </div>

        {/* Escena */}
        <div
          ref={scene}
          className="relative h-[440px] overflow-hidden border-4 border-black"
          style={{ background: "linear-gradient(#3fa9ff 0 30%, #6cc0ff 30% 50%, #a8dcff 50% 62%, #ffd9a0 62% 100%)", boxShadow: "8px 8px 0 #000" }}
        >
          <div aria-hidden="true" className="absolute top-10 right-[14%] size-14" style={{ background: "#fff1a8", boxShadow: "0 0 0 8px rgba(255,241,168,.35)" }} />

          {/* Dos copias idénticas: el desplazamiento de -50 % encaja sin costura. */}
          <div data-layer="clouds" aria-hidden="true" className="absolute top-[50px] left-0 flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-start gap-[380px] pr-[380px]">
                {CLOUDS.map((sc, i) => (
                  <Sprite key={i} name="cloud" scale={sc} />
                ))}
              </div>
            ))}
          </div>

          <div aria-hidden="true" className="absolute inset-x-0 bottom-[140px] h-[170px] overflow-hidden">
            <div data-layer="mountains" className="h-full w-[200%]">
              <Terrain layer={MOUNTAINS} />
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-[140px] h-[90px] overflow-hidden">
            <div data-layer="hills" className="h-full w-[200%]">
              <Terrain layer={HILLS} />
            </div>
          </div>

          <div data-layer="front" aria-hidden="true" className="absolute bottom-[140px] left-0 flex w-max items-end">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-end gap-[120px] pl-[60px] pr-[60px]">
                <Sprite name="palm" scale={5} />
                <TurnSign withArrow />
                <Sprite name="palm" scale={4} />
                <div className="flex flex-col items-center">
                  <div className="border-[3px] border-white px-2 py-1.5 font-pixel text-[8px] whitespace-nowrap text-white" style={{ background: "#1f8a4a" }}>
                    {riderWorld.signNewDestination}
                  </div>
                  <div className="h-[46px] w-1.5" style={{ background: "#6a6a74" }} />
                </div>
                <Rock shadow />
                <Sprite name="palm" scale={5} />
                <TurnSign withArrow={false} />
                <Sprite name="palm" scale={4} />
                <Rock shadow={false} />
              </div>
            ))}
          </div>

          {/* Carretera */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[140px] overflow-hidden" style={{ background: "#3a3a44", borderTop: "8px solid #cfcfd6" }}>
            <div
              data-layer="road"
              className="absolute top-14 left-0 h-2"
              style={{ width: `calc(100% + ${ROAD_SHIFT}px)`, background: "repeating-linear-gradient(90deg, #ffc400 0 60px, transparent 60px 120px)" }}
            />
            <div className="absolute inset-x-0 bottom-2.5 h-1.5" style={{ background: "#cfcfd6" }} />
          </div>

          {/* Atardecer: capa cálida que entra y sale (alternativa a filter: hue-rotate). */}
          <div
            data-layer="dusk"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0"
            style={{ background: "linear-gradient(rgba(122,40,140,.28), rgba(255,106,44,.22) 60%, rgba(120,40,60,.18))" }}
          />

          {/* Andrés en su moto */}
          <div className="absolute bottom-10 left-[12%]" style={{ animation: "bob .5s steps(2) infinite", animationPlayState: playState }}>
            <AnimatedSprite sheet="andres-ride" scale={5} playing={riding} alt={riderWorld.riderAlt} />
          </div>

          {/* Panel del motor */}
          <div
            className="absolute top-4 left-4 border-[3px] border-cream px-3 py-2.5 font-pixel text-[9px] leading-[1.9] text-cream"
            style={{ background: "rgba(7,13,31,.88)" }}
          >
            <span aria-live="polite">
              {riderWorld.motorLabel}{" "}
              <span style={{ color: riding ? "#3cbf4a" : "#ff8a8a" }}>{riding ? riderWorld.motorOn : riderWorld.motorOff}</span>
            </span>
            <br />
            {riderWorld.modeLine}
          </div>
        </div>

        {/* Tarjetas */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[18px]">
          {riderWorld.cards.map((c) => (
            <PixelPanel key={c.title} borderColor="#ffc400" className="flex flex-col gap-2 p-[18px]">
              <p className="m-0 font-pixel text-[10px] text-moto">{c.title}</p>
              <p className="m-0 text-base leading-[1.5]">{c.text}</p>
            </PixelPanel>
          ))}
        </div>
      </div>
    </section>
  );
}

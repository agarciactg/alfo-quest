"use client";

import { useState, type CSSProperties } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { PixelButton } from "@/components/ui/PixelButton";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { fmt } from "@/i18n/format";
import type { SpriteScale } from "@/lib/sprites";
import { PARAMO_MOUNTAINS } from "@/lib/travelerTerrain";

// NIVEL 06 · THE WORLD TRAVELER — viaje en 6 pasos (referencia: sección #nivel-06,
// lógica `trip` de renderVals). Aeropuerto → despegue → laguna de páramo → WORLD DISCOVERER.
//
// La referencia mueve al viajero y al avión con `left`/`bottom`. Aquí se hace con
// `transform` (regla del proyecto: solo transform/opacity): la escena es un
// contenedor de consulta y `cqw` equivale al mismo porcentaje del ancho.

const CLOUDS: SpriteScale[] = [4, 6, 3, 5];
const BASE_BOTTOM = 80;

const pct = (v: string) => parseFloat(v);

export function World06Traveler() {
  const { worlds, travelerWorld: tw } = useContent();
  const world = worlds[6];
  const LAST = tw.steps.length - 1;
  const g = useGame();
  const [trip, setTrip] = useState(0);

  const next = () => {
    const n = trip === LAST ? 0 : trip + 1;
    setTrip(n);
    g.sfx(n === 4 ? "plane" : "step");
    if (n === LAST) g.unlock("world");
  };
  const back = () => {
    setTrip(Math.max(0, trip - 1));
    g.sfx("click");
  };

  const atAirport = trip < 4;
  const atDestination = trip === LAST;
  const withBag = trip >= 1 && trip <= 2;
  const [planeLeft, planeBottom, planeRot] = tw.plane[trip];

  const travelerStyle: CSSProperties = {
    transform: `translateX(${pct(tw.travelerLeft[trip])}cqw)`,
    transition: "transform .8s steps(8)",
  };
  const planeStyle: CSSProperties = {
    transform: `translate(${pct(planeLeft)}cqw, ${BASE_BOTTOM - pct(planeBottom)}px) rotate(${planeRot})`,
    transition: "transform 1s steps(10)",
  };

  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-[30px]">
        <WorldHeader world={world} introColor="#d4def5" />

        <div className="flex flex-wrap items-stretch gap-[26px]">
          {/* Escena */}
          <div
            className="relative h-[420px] min-w-0 flex-[999_1_600px] overflow-hidden border-4 border-black"
            style={{ background: tw.skies[trip], boxShadow: "8px 8px 0 #000", containerType: "inline-size" }}
          >
            <div
              aria-hidden="true"
              className="absolute top-10 left-0 flex w-[200%] items-start gap-[300px]"
              style={{ animation: `drift ${trip === 4 ? "8s" : "70s"} linear infinite` }}
            >
              {CLOUDS.map((sc, i) => (
                <Sprite key={i} name="cloud" scale={sc} />
              ))}
            </div>

            {atAirport && (
              <>
                <div aria-hidden="true" className="absolute bottom-20 left-[4%] flex h-[150px] w-[46%] flex-col border-4 border-black bg-[#d8dfef]">
                  <div className="border-b-4 border-black bg-blue px-2.5 py-2 font-pixel text-[11px] text-white">{tw.airportSign}</div>
                  <div className="grid flex-1 grid-cols-4 gap-2 p-2.5">
                    <span className="border-[3px] border-black bg-[#3fa9ff]" />
                    <span className="border-[3px] border-black bg-[#3fa9ff]" />
                    <span className="border-[3px] border-black bg-[#3fa9ff]" />
                    <span className="flex items-center justify-center border-[3px] border-black bg-[#15151c] font-pixel text-[9px] text-gold">
                      {tw.gate}
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-20 left-0 flex items-end gap-1" style={travelerStyle}>
                  <AnimatedSprite sheet="andres-travel-walk" scale={5} alt={tw.travelerAlt} />
                  {withBag && <Sprite name="suitcase" scale={4} />}
                </div>
              </>
            )}

            <div className="absolute bottom-20 left-0" style={planeStyle}>
              <div className="plane-sm">
                <Sprite name="plane" scale={5} alt={tw.planeAlt} />
              </div>
            </div>

            {/* Pista */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-[#4a4a54]" style={{ borderTop: "6px solid #2fa24a" }}>
              <div
                className="absolute inset-x-0 top-[34px] h-1.5"
                style={{ background: "repeating-linear-gradient(90deg, #f7f3e3 0 40px, transparent 40px 80px)" }}
              />
            </div>

            {atDestination && (
              <div className="absolute inset-0" style={{ background: "linear-gradient(#1f5fd0 0 48%, #3f7fe8 48% 60%)", animation: "pop .4s steps(4)" }}>
                <div aria-hidden="true" className="absolute inset-x-0 bottom-[120px] h-[150px] overflow-hidden">
                  <div className="h-full w-[200%]">
                    <svg viewBox="0 0 1600 150" preserveAspectRatio="none" shapeRendering="crispEdges" className="block h-full w-full">
                      {PARAMO_MOUNTAINS.map((m) => (
                        <polygon key={m.fill} fill={m.fill} points={m.points} />
                      ))}
                    </svg>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[124px] bg-[#8a7a3a]" />
                <div
                  aria-hidden="true"
                  className="absolute bottom-[60px] left-[18%] h-16 w-[44%] border-4 border-[#1a3a7a] bg-[#2a4f9a]"
                  style={{ boxShadow: "inset 0 8px 0 #3f6fc0" }}
                />
                <div className="absolute right-[16%] bottom-10">
                  <Sprite name="travel" scale={6} alt={tw.destinationAlt} />
                </div>
                <div
                  className="absolute top-6 left-1/2 border-4 border-gold bg-ink px-3.5 py-2.5 font-pixel text-[11px] whitespace-nowrap text-gold"
                  style={{ transform: "translateX(-50%)" }}
                >
                  {tw.destinationBanner}
                </div>
              </div>
            )}
          </div>

          {/* Pase de abordar + pasos */}
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-[18px]">
            <div className="flex flex-col border-4 border-black bg-cream text-ink" style={{ boxShadow: "6px 6px 0 #000" }}>
              <p className="m-0 border-b-4 border-black bg-red-deep px-3.5 py-2.5 font-pixel text-[10px] text-white">{tw.pass.title}</p>
              <dl className="m-0 grid grid-cols-2 gap-3 p-3.5">
                {tw.pass.fields.map((f) => (
                  <div key={f.term}>
                    <dt className="font-pixel text-[8px] text-[#5a5a66]">{f.term}</dt>
                    <dd className="m-0 mt-1 font-bold">{f.value ?? (atDestination ? tw.destinationName : tw.destinationHidden)}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ol className="m-0 flex list-none flex-col gap-1.5 p-0">
              {tw.steps.map((label, i) => (
                <li
                  key={label}
                  aria-current={i === trip ? "step" : undefined}
                  className="flex items-center gap-2.5 border-[3px] border-black px-2.5 py-2 text-[15px]"
                  style={{
                    background: i === trip ? "#ffd23f" : i < trip ? "#2a356c" : "#0e1530",
                    color: i === trip ? "#070d1f" : "#f7f3e3",
                  }}
                >
                  <span className="font-pixel text-[9px]">{`0${i + 1}`}</span>
                  {label}
                </li>
              ))}
            </ol>

            <p className="sr-only" aria-live="polite">
              {fmt(tw.stepStatus, { n: trip + 1, total: tw.steps.length, step: tw.steps[trip] })}
            </p>

            <div className="flex gap-2.5">
              <PixelButton tone="outline" shadow="md" onClick={back} className="flex-1">
                {tw.backLabel}
              </PixelButton>
              <PixelButton tone="gold" shadow="md" onClick={next} className="flex-[2]">
                {trip === LAST ? tw.restartLabel : tw.nextLabel}
              </PixelButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

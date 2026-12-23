"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { PixelButton } from "@/components/ui/PixelButton";
import { Sprite } from "@/components/ui/Sprite";
import { useGame } from "@/context/GameContext";
import { secret } from "@/data/achievements";
import { profile } from "@/data/profile";
import { startWorld as sw, worlds } from "@/data/worlds";
import { MOTION_QUERIES, gsap, useGSAP } from "@/lib/gsap";
import { steppedHill } from "@/lib/scenery";
import type { SpriteScale } from "@/lib/sprites";

// NIVEL 00 · PRESS START — nivel de plataformas ORIGINAL (decisión de Andrés,
// sustituye al atardecer en la playa de la referencia). Convenciones del género
// (marcador, cielo plano, colinas, bloques flotantes, suelo de bloques) con
// elementos propios: bloques de código </>, piedra coralina de Cartagena, un
// "bug" que patrulla y la luna secreta de siempre. Nada de Nintendo.

const world = worlds[0];
const CLOUDS: SpriteScale[] = [6, 4, 5, 4];
const HILLS = [
  { w: 360, h: 150, fill: "#2f9a3e", edge: "#1f6e2b", className: "-left-10" },
  { w: 220, h: 86, fill: "#4cc35a", edge: "#2f9a3e", className: "left-[22%] hide-sm" },
  { w: 300, h: 120, fill: "#2f9a3e", edge: "#1f6e2b", className: "right-[24%] hide-sm" },
  { w: 180, h: 70, fill: "#4cc35a", edge: "#2f9a3e", className: "-right-6" },
] as const;

/** Piedra coralina: fila de bloques con juntas (filas alternas desplazadas). */
const stoneRow = (offset: number): CSSProperties => ({
  background: `linear-gradient(90deg, #9c6a35 0 4px, transparent 4px) ${offset}px 0 / 48px 100%, linear-gradient(#f0c27a 0 4px, transparent 4px), #d9a25a`,
  borderBottom: "4px solid #9c6a35",
});

const pad = (n: number, len: number) => String(n).padStart(len, "0");

export function World00Start() {
  const g = useGame();
  const root = useRef<HTMLElement>(null);
  const [used, setUsed] = useState<readonly number[]>([]);
  /** Golpe (nº de bump) en el que cada bloque soltó su moneda. */
  const [coinAt, setCoinAt] = useState<Record<number, number>>({});
  const [bumps, setBumps] = useState<Record<number, number>>({});
  const [jumping, setJumping] = useState(false);
  const jumpT = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(jumpT.current), []);

  const hitBlock = (i: number) => {
    const bump = (bumps[i] ?? 0) + 1;
    setBumps((b) => ({ ...b, [i]: bump }));
    setJumping(true);
    clearTimeout(jumpT.current);
    jumpT.current = setTimeout(() => setJumping(false), 380);
    if (used.includes(i)) {
      g.sfx("click");
      return;
    }
    setUsed((u) => [...u, i]);
    setCoinAt((c) => ({ ...c, [i]: bump }));
    g.sfx("coin");
  };

  const coins = used.length;
  const score = g.badgeCount * 1000 + coins * 100;

  // Parallax suave al salir de la pantalla de inicio (solo sin movimiento reducido).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motionOk, () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-depth='sky']", { y: -50, ease: "none", scrollTrigger: st });
        gsap.to("[data-depth='far']", { y: 40, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id={world.anchor}
      data-world={world.index}
      className="world-section relative min-h-[760px] overflow-hidden"
      style={{ background: world.background }}
    >
      {/* Marcador (decorativo; el HUD fijo es el que anuncia el progreso) */}
      <div
        aria-hidden="true"
        className="relative z-[1] mx-auto grid max-w-[1320px] grid-cols-4 gap-2 px-6 pt-5 font-pixel text-[8px] leading-[1.9] text-ink min-[400px]:text-[9px] sm:text-xs"
      >
        <p className="m-0">
          {sw.scoreboard.player}
          <br />
          {pad(score, 6)}
        </p>
        <p className="m-0 flex items-end gap-1.5">
          <Sprite name="coin" scale={2} className="mb-1" eager />
          {`×${pad(coins, 2)}`}
        </p>
        <p className="m-0">
          {sw.scoreboard.world}
          <br />
          {sw.scoreboard.worldValue}
        </p>
        <p className="m-0 text-right sm:text-left">
          {sw.scoreboard.year}
          <br />
          {sw.scoreboard.yearValue}
        </p>
      </div>

      {/* Luna de día (secreto) */}
      <button
        type="button"
        onClick={g.findSecret}
        aria-label={secret.triggerLabel}
        className="pixel-btn absolute top-[92px] right-[8%] z-[1] size-11 border-0 p-0 max-[760px]:top-[74px] max-[760px]:right-6"
        style={{ background: "#f4f8ff", "--btn-shadow": "0 0 0 5px rgba(255,255,255,.25), inset -10px -6px 0 #c9d6ea" } as CSSProperties}
      />

      {/* Nubes */}
      <div data-depth="sky" aria-hidden="true" className="absolute inset-x-0 top-[120px] h-[200px]">
        <div className="absolute top-0 left-0 flex w-[200%] items-start gap-[360px]" style={{ animation: "drift 90s linear infinite" }}>
          {CLOUDS.map((sc, i) => (
            <Sprite key={i} name="cloud" scale={sc} eager style={{ marginTop: i % 2 ? 60 : 0 }} />
          ))}
        </div>
      </div>

      {/* Colinas */}
      <div data-depth="far" aria-hidden="true" className="absolute inset-x-0 bottom-[112px] h-[150px]">
        {HILLS.map((h, i) => (
          <svg
            key={i}
            viewBox={`0 0 ${h.w} ${h.h}`}
            width={h.w}
            height={h.h}
            shapeRendering="crispEdges"
            className={`absolute bottom-0 block ${h.className}`}
          >
            <polygon points={steppedHill(h.w, h.h)} fill={h.fill} stroke={h.edge} strokeWidth={4} />
          </svg>
        ))}
      </div>

      {/* Palmera */}
      <div aria-hidden="true" className="absolute right-[3%] bottom-[112px] max-[760px]:hidden">
        <Sprite name="palm" scale={8} eager />
      </div>

      {/* Suelo: césped + tres filas de piedra coralina */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[112px]">
        <div className="h-4 border-y-4 border-black" style={{ background: "repeating-linear-gradient(90deg, #3cbf4a 0 12px, #2f9a3e 12px 16px)" }} />
        <div className="h-8" style={stoneRow(0)} />
        <div className="h-8" style={stoneRow(24)} />
        <div className="h-8" style={stoneRow(0)} />
      </div>

      {/* Bug que patrulla */}
      <div
        aria-hidden="true"
        className="absolute bottom-[112px] left-[4%] [--patrol:56px] min-[420px]:[--patrol:90px] xl:left-[6%] xl:[--patrol:240px]"
        style={{ animation: "patrol-move 7s linear infinite alternate" }}
      >
        <div style={{ animation: "face 14s linear infinite" }}>
          <AnimatedSprite sheet="bug-walk" scale={4} fps={4} />
        </div>
      </div>

      {/* Bloques flotantes + Andrés */}
      <div className="absolute bottom-[112px] left-1/2 h-[300px] w-[300px] -translate-x-1/2 xl:right-[8%] xl:left-auto xl:translate-x-0">
        <div className="absolute top-0 left-[30px] flex">
          {sw.blocks.map((kind, i) => {
            const bumpKey = bumps[i] ?? 0;
            if (kind === "stone") {
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  className="block size-12 border-4 border-black"
                  style={{ background: "#d9a25a", boxShadow: "inset 4px 4px 0 #f0c27a, inset -4px -4px 0 #9c6a35" }}
                />
              );
            }
            const isUsed = used.includes(i);
            return (
              <button
                key={i}
                type="button"
                onClick={() => hitBlock(i)}
                aria-label={isUsed ? sw.emptyBlockLabel : sw.codeBlockLabel}
                aria-disabled={isUsed || undefined}
                className="relative size-12 cursor-pointer border-0 bg-transparent p-0"
              >
                <span
                  key={bumpKey}
                  className="flex size-full items-center justify-center border-4 border-black font-pixel text-[10px]"
                  style={{
                    background: isUsed ? "#5a6aa0" : "#3fd0ff",
                    color: "#070d1f",
                    boxShadow: isUsed ? "inset 4px 4px 0 #7a8ac0, inset -4px -4px 0 #3a4a7a" : "inset 4px 4px 0 #a8ecff, inset -4px -4px 0 #1f8fb8",
                    animation: bumpKey ? "bump .24s steps(3)" : undefined,
                  }}
                >
                  {isUsed ? "" : "</>"}
                </span>
                {coinAt[i] === bumpKey && (
                  <span
                    key={`coin-${bumpKey}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 left-1/2 -ml-[15px] opacity-0"
                    style={{ animation: "coinpop .6s steps(6)" }}
                  >
                    <Sprite name="coin" scale={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div
          className="absolute bottom-0 left-[102px]"
          style={{ transform: jumping ? "translateY(-80px)" : "none", transition: "transform .16s steps(3)" }}
        >
          <Sprite name={jumping ? "dev_jump" : "dev"} scale={6} alt={jumping ? sw.heroJumpAlt : sw.heroAlt} eager />
        </div>
      </div>

      {/* Contenido */}
      <div className="relative mx-auto flex max-w-[1320px] flex-col items-start gap-5 px-6 pt-16 pb-[440px] max-[760px]:pt-[88px] xl:pb-[150px]">
        <p className="m-0 font-pixel text-[11px] tracking-[2px] text-ink">{sw.kicker}</p>

        <div
          className="flex max-w-[680px] flex-col gap-3 border-4 border-black bg-panel px-6 py-5"
          style={{ boxShadow: "inset 0 0 0 4px #ffd23f, 8px 8px 0 #000" }}
        >
          <h1
            className="m-0 font-pixel leading-[1.05] text-gold"
            style={{ fontSize: "clamp(40px, 8vw, 96px)", textShadow: "6px 6px 0 #e8412c, 10px 10px 0 #000" }}
          >
            {profile.heroName}
          </h1>
          <p
            className="m-0 font-title font-bold tracking-[1px] text-cream min-[400px]:tracking-[3px]"
            style={{ fontSize: "clamp(22px, 3.2vw, 38px)", textShadow: "4px 4px 0 #000" }}
          >
            {profile.gameTitle}
          </p>
        </div>

        <p
          className="m-0 max-w-[600px] border-4 border-black px-4 py-3 text-lg text-cream"
          style={{ background: "rgba(7,13,31,.86)", boxShadow: "6px 6px 0 #000" }}
        >
          {sw.tagline}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-4">
          <PixelButton href={`#${sw.startTarget}`} onClick={() => g.sfx("unlock")} tone="red" size="xl" shadow="lg" className="gap-3">
            <span aria-hidden="true" style={{ animation: "blink 1s steps(1) infinite" }}>
              ▶
            </span>{" "}
            {sw.startLabel}
          </PixelButton>
          <span className="font-pixel text-[10px] text-ink" style={{ animation: "blink 1.4s steps(1) infinite" }}>
            {sw.hint}
          </span>
        </div>

        <nav aria-label={sw.shortcutsAria} className="flex flex-wrap items-center gap-2.5">
          <span className="font-pixel text-[9px] text-ink">{sw.shortcutsLabel}</span>
          {sw.shortcuts.map((s) => (
            <PixelButton key={s.anchor} href={`#${s.anchor}`} tone="cream" size="xs" shadow="sm">
              {s.label}
            </PixelButton>
          ))}
          <PixelButton href={profile.cv.href} download={profile.cv.fileName} tone="gold" size="xs" shadow="sm">
            {sw.cvLabel}
          </PixelButton>
        </nav>
      </div>
    </section>
  );
}

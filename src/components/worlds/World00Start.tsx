"use client";

import { useRef, type CSSProperties } from "react";
import { PixelButton } from "@/components/ui/PixelButton";
import { Sprite } from "@/components/ui/Sprite";
import { useGame } from "@/context/GameContext";
import { secret } from "@/data/achievements";
import { profile } from "@/data/profile";
import { startWorld, worlds } from "@/data/worlds";
import { MOTION_QUERIES, gsap, useGSAP } from "@/lib/gsap";
import { starField } from "@/lib/scenery";
import type { SpriteScale } from "@/lib/sprites";

// NIVEL 00 · PRESS START — atardecer en la playa (referencia: sección #nivel-00).
// Capas: cielo a franjas con estrellas, luna secreta, nubes y gaviotas en deriva,
// sol pixel hundido, skyline, mar con reflejo y olas, espuma, arena y palmeras.

const world = worlds[0];
const STARS = starField(2600, 24, 21);
const CLOUDS: SpriteScale[] = [5, 4, 6, 4];
const GULLS: SpriteScale[] = [4, 3, 4, 3, 4];
const SKYLINE = [
  [18, 56],
  [12, 34],
  [22, 80],
  [14, 48],
  [26, 96],
  [16, 62],
  [20, 40],
] as const;
const REFLECTION = [
  [200, 8, "#ffd23f", "1.4s", "0s"],
  [150, 8, "#ffb52a", "1.8s", ".3s"],
  [170, 6, "#ffd23f", "1.2s", ".6s"],
  [110, 6, "#ff9a1f", "1.6s", ".2s"],
  [130, 6, "#ffd23f", "2s", ".9s"],
  [70, 6, "#ff9a1f", "1.3s", ".4s"],
  [90, 4, "#ffd23f", "1.7s", "1s"],
] as const;
const WAVES = [
  [46, "rgba(255,214,240,.55) 0 40px, transparent 40px 140px", "road 3s linear infinite"],
  [96, "rgba(255,214,240,.45) 0 60px, transparent 60px 180px", "road 4.5s linear reverse infinite"],
  [148, "rgba(255,214,240,.35) 0 30px, transparent 30px 120px", "road 3.6s linear infinite"],
] as const;

export function World00Start() {
  const g = useGame();
  const root = useRef<HTMLElement>(null);

  // Parallax suave al salir de la pantalla de inicio (solo sin movimiento reducido).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motionOk, () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-depth='sun']", { yPercent: 35, ease: "none", scrollTrigger: st });
        gsap.to("[data-depth='far']", { y: 60, ease: "none", scrollTrigger: st });
        gsap.to("[data-depth='sky']", { y: -40, ease: "none", scrollTrigger: st });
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
      className="world-section relative min-h-[720px] overflow-hidden"
      style={{ background: world.background }}
    >
      {/* Cielo a franjas + estrellas */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-[320px]"
        style={{
          background:
            "linear-gradient(#1c0a52 0 12%, #3b0f78 12% 24%, #6a138c 24% 36%, #a3168f 36% 48%, #d81e7a 48% 59%, #ff3d5a 59% 69%, #ff6a2c 69% 79%, #ff9a1f 79% 89%, #ffc83a 89% 100%)",
        }}
      >
        {STARS.map((s, i) => (
          <span
            key={i}
            className="absolute"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, background: s.color, animation: s.animation }}
          />
        ))}
      </div>

      {/* Luna secreta */}
      <button
        type="button"
        onClick={g.findSecret}
        aria-label={secret.triggerLabel}
        className="pixel-btn absolute top-[76px] right-[8%] z-[1] size-11 border-0 p-0 max-[760px]:top-6"
        style={{ background: "#fff1c2", "--btn-shadow": "0 0 0 5px rgba(255,241,194,.2), inset -10px -6px 0 #e8c9a6" } as CSSProperties}
      />

      {/* Nubes y gaviotas en deriva */}
      <div data-depth="sky" aria-hidden="true" className="absolute inset-x-0 top-0 h-[260px]">
        <div className="absolute top-[110px] left-0 flex w-[200%] items-start gap-[380px]" style={{ animation: "drift 80s linear infinite" }}>
          {CLOUDS.map((sc, i) => (
            <Sprite key={i} name="cloud_sun" scale={sc} eager />
          ))}
        </div>
        <div
          className="absolute top-[170px] left-0 flex w-[200%] items-start gap-[260px] pl-[120px]"
          style={{ animation: "drift 40s linear infinite" }}
        >
          {GULLS.map((sc, i) => (
            <Sprite key={i} name="gull" scale={sc} eager />
          ))}
        </div>
      </div>

      {/* Sol hundido */}
      <div data-depth="sun" aria-hidden="true" className="sun-pos absolute bottom-[206px] left-[76%] -translate-x-1/2">
        <Sprite name="sun" scale={8} eager />
      </div>

      {/* Skyline */}
      <div data-depth="far" aria-hidden="true" className="hide-sm absolute bottom-[320px] left-[48%] flex items-end gap-1 opacity-85">
        {SKYLINE.map(([w, h], i) => (
          <span
            key={i}
            style={{ width: w, height: h, background: "#6a1466", boxShadow: i === 4 ? "inset 0 6px 0 #7a1a76" : undefined }}
          />
        ))}
      </div>

      {/* Mar: reflejo y olas */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[120px] h-[200px] overflow-hidden"
        style={{ background: "linear-gradient(#ff8a3c 0 8px, #e8306f 8px 26%, #a81a86 26% 52%, #6a1488 52% 78%, #3f0f78 78% 100%)" }}
      >
        <div className="refl-pos absolute top-2 left-[76%] flex -translate-x-1/2 flex-col items-center gap-2.5">
          {REFLECTION.map(([w, h, c, d, delay], i) => (
            <span key={i} style={{ width: w, height: h, background: c, animation: `twinkle ${d} steps(2) ${delay} infinite` }} />
          ))}
        </div>
        {WAVES.map(([top, stops, anim], i) => (
          <div
            key={i}
            className="absolute inset-x-0 h-1"
            style={{ top, background: `repeating-linear-gradient(90deg, ${stops})`, animation: anim }}
          />
        ))}
      </div>

      {/* Espuma */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[112px] h-3.5"
        style={{
          background: "repeating-linear-gradient(90deg, #ffffff 0 28px, #ffe1f0 28px 36px, #ffffff 36px 52px, transparent 52px 64px)",
          animation: "wipe 2.4s linear infinite",
        }}
      />

      {/* Arena */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[112px]"
        style={{
          background: "repeating-linear-gradient(90deg, transparent 0 22px, rgba(201,122,58,.35) 22px 26px, transparent 26px 50px), #ffcf6a",
          borderTop: "12px solid #e89a4a",
        }}
      >
        <span className="absolute top-10 left-[18%] h-2 w-3" style={{ background: "#ff7aa8" }} />
        <span className="absolute top-[70px] left-[47%] h-2 w-2.5" style={{ background: "#fff4dc" }} />
        <span className="absolute top-[30px] left-[66%] h-2 w-3.5" style={{ background: "#ff9a6a" }} />
      </div>

      {/* Palmeras en silueta */}
      <div aria-hidden="true" className="palm-sm absolute bottom-[60px] -left-10">
        <Sprite name="palm_sil" scale={13} eager />
      </div>
      <div aria-hidden="true" className="hide-sm absolute -right-[30px] bottom-[70px]">
        <Sprite name="palm_sil" scale={10} eager />
      </div>

      {/* Contenido */}
      <div className="relative mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-10 px-6 pt-24 pb-[140px]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[22px]">
          <p className="m-0 font-pixel text-[11px] tracking-[2px] text-sky">{startWorld.kicker}</p>
          <h1
            className="m-0 font-pixel leading-[1.05] text-gold"
            style={{ fontSize: "clamp(44px, 9vw, 112px)", textShadow: "6px 6px 0 #e8412c, 12px 12px 0 #000" }}
          >
            {profile.heroName}
          </h1>
          <p
            className="m-0 font-title font-bold tracking-[1px] text-cream min-[400px]:tracking-[3px]"
            style={{ fontSize: "clamp(24px, 3.4vw, 40px)", textShadow: "4px 4px 0 #000" }}
          >
            {profile.gameTitle}
          </p>
          <p className="m-0 max-w-[560px] text-lg text-cream" style={{ textShadow: "2px 2px 0 #000" }}>
            {startWorld.tagline}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <PixelButton href={`#${startWorld.startTarget}`} onClick={() => g.sfx("unlock")} tone="red" size="xl" shadow="lg" className="gap-3">
              <span aria-hidden="true" style={{ animation: "blink 1s steps(1) infinite" }}>
                ▶
              </span>{" "}
              {startWorld.startLabel}
            </PixelButton>
            <span
              className="font-pixel text-[10px] text-[#fff1a8]"
              style={{ animation: "blink 1.4s steps(1) infinite", textShadow: "2px 2px 0 #000" }}
            >
              {startWorld.hint}
            </span>
          </div>

          <nav aria-label={startWorld.shortcutsAria} className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <span className="font-pixel text-[9px] text-cream" style={{ textShadow: "2px 2px 0 #000" }}>
              {startWorld.shortcutsLabel}
            </span>
            {startWorld.shortcuts.map((s) => (
              <PixelButton key={s.anchor} href={`#${s.anchor}`} tone="cream" size="xs" shadow="none">
                {s.label}
              </PixelButton>
            ))}
            <PixelButton href={profile.cv.href} download={profile.cv.fileName} tone="gold" size="xs" shadow="none">
              {startWorld.cvLabel}
            </PixelButton>
          </nav>
        </div>

        {/* Andrés en la playa */}
        <div className="-mb-[84px] flex flex-[0_1_360px] flex-col items-center gap-2.5">
          <div aria-hidden="true" style={{ animation: "spin 1.2s steps(4) infinite" }}>
            <Sprite name="coin" scale={4} eager />
          </div>
          <div style={{ animation: "bob 1.6s steps(4) infinite" }}>
            <Sprite name="dev" scale={8} alt={startWorld.heroAlt} eager />
          </div>
          <div aria-hidden="true" className="-mt-1.5 h-3.5 w-[120px]" style={{ background: "rgba(140,60,20,.35)" }} />
        </div>
      </div>
    </section>
  );
}

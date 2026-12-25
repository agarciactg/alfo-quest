"use client";

import { useEffect, useRef } from "react";
import { PixelButton } from "@/components/ui/PixelButton";
import { Sprite } from "@/components/ui/Sprite";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useWorldTracker } from "@/hooks/useWorldTracker";

// HUD fijo: nombre, mundo actual (ScrollTrigger), barra de 9 segmentos,
// logros x/8, sonido, música, volumen y MENÚ.

export function Hud() {
  const { profile, hudUi, worlds } = useContent();
  const g = useGame();
  const ref = useRef<HTMLElement>(null);
  useWorldTracker(g.setWorld);

  // Publica la altura del HUD en --hud-h para el scroll-margin de los mundos.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--hud-h", `${el.offsetHeight}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const current = worlds[g.world] ?? worlds[0];

  return (
    <header
      ref={ref}
      className="sticky top-0 z-50 border-b-4 border-black"
      style={{ background: "rgba(7,13,31,.94)", boxShadow: "0 4px 0 #1f2a52" }}
    >
      <div className="hud-sm mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-5 gap-y-3 px-5 py-2.5">
        <a href={`#${hudUi.homeAnchor}`} className="flex items-center gap-2.5 text-cream no-underline">
          <Sprite name="dev" scale={2} alt={hudUi.avatarAlt} eager />
          <span className="font-pixel text-xs text-gold">{profile.heroName}</span>
          <span className="hide-sm flex gap-1">
            <Sprite name="heart" scale={2} eager />
            <Sprite name="heart" scale={2} eager />
            <Sprite name="heart" scale={2} eager />
          </span>
        </a>

        <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1.5">
          <span className="overflow-hidden text-ellipsis whitespace-nowrap font-pixel text-[10px] text-muted-2" aria-live="polite">
            {hudUi.worldPrefix} {current.num} · <span className="text-cream">{current.name}</span>
          </span>
          <div
            className="flex gap-1"
            role="progressbar"
            aria-label={hudUi.progressAria}
            aria-valuemin={1}
            aria-valuemax={worlds.length}
            aria-valuenow={g.world + 1}
            aria-valuetext={`${hudUi.worldPrefix} ${current.num} · ${current.name}`}
          >
            {worlds.map((w) => (
              <span
                key={w.num}
                className="block h-2 max-w-[34px] flex-[1_1_0] border-2 border-black"
                style={{ background: w.index <= g.world ? w.segColor : "#1c2550" }}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <PixelButton
            tone="outlineGold"
            onClick={() => g.openPanel("logros")}
            aria-label={`${hudUi.achievementsAria}: ${g.badgeCount}/${g.badgeTotal}`}
          >
            <Sprite name="star" scale={2} eager /> {g.badgeCount}/{g.badgeTotal}
          </PixelButton>
          <PixelButton tone={g.sound ? "green" : "off"} onClick={g.toggleSound} aria-pressed={g.sound}>
            ♪ <span className="hide-sm">{hudUi.soundPrefix}</span>
            {g.sound ? hudUi.soundOn : hudUi.soundOff}
          </PixelButton>
          {g.sound && (
            <>
              <PixelButton tone="outline" onClick={g.toggleMusic} aria-pressed={g.music}>
                {g.music ? hudUi.musicOn : hudUi.musicOff}
              </PixelButton>
              <label className="flex min-h-11 items-center gap-1.5 font-pixel text-[9px] text-muted-2">
                {hudUi.volumeLabel}
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={g.vol}
                  onChange={(e) => g.setVol(+e.target.value)}
                  className="w-20 accent-gold"
                />
              </label>
            </>
          )}
          <LanguageSwitcher variant="hud" />
          <PixelButton tone="gold" onClick={() => g.openPanel("menu")} aria-haspopup="dialog">
            {hudUi.menuLabel}
          </PixelButton>
        </div>
      </div>
    </header>
  );
}

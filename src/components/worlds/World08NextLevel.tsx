"use client";

import { PixelButton } from "@/components/ui/PixelButton";
import { Sprite } from "@/components/ui/Sprite";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { isExternal, linkProps } from "@/lib/links";
import { DAWN_MOUNTAINS, DAWN_STARS } from "@/lib/nextLevelScenery";
import { ContactForm } from "./ContactForm";

// NIVEL 08 · THE NEXT LEVEL — amanecer en la montaña (referencia: sección #nivel-08).
// Aceptar el siguiente nivel → NEXT LEVEL; contacto, CV, formulario, frase y créditos.


export function World08NextLevel() {
  const { worlds, profile, nextLevelWorld: nl, common } = useContent();
  const world = worlds[8];
  const { github, linkedin, email } = profile.contact;
  const LINKS = [github, linkedin, email];
  const g = useGame();
  const accepted = g.hasBadge("next");

  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative overflow-hidden px-6 pt-20"
      style={{ background: world.background }}
    >
      {/* Estrellas */}
      <div aria-hidden="true" className="absolute inset-0">
        {DAWN_STARS.map((s, i) => (
          <span
            key={i}
            className="absolute"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              background: s.color,
              animation: `twinkle ${s.dur}s steps(2) ${s.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Montañas */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-80">
        <div className="h-full w-[200%]">
          <svg viewBox="0 0 1600 320" preserveAspectRatio="none" shapeRendering="crispEdges" className="block h-full w-full">
            {DAWN_MOUNTAINS.map((m) => (
              <polygon key={m.fill} fill={m.fill} points={m.points} />
            ))}
          </svg>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1320px] flex-col items-center gap-[26px] text-center">
        <p className="m-0 font-pixel text-[11px] text-[#fff1a8]" style={{ textShadow: "2px 2px 0 #000" }}>
          {nl.kicker}
        </p>
        <h2
          className="m-0 max-w-[1100px] font-pixel leading-[1.3] text-gold"
          style={{ fontSize: "clamp(24px, 4.6vw, 56px)", textShadow: "5px 5px 0 #e8412c, 10px 10px 0 #000" }}
        >
          {nl.headline[0]}
          <br />
          {nl.headline[1]}
        </h2>
        <p
          className="m-0 max-w-[780px] font-title font-semibold text-white"
          style={{ fontSize: "clamp(20px, 2.4vw, 28px)", textShadow: "3px 3px 0 #000" }}
        >
          {nl.subhead}
        </p>
        <p className="m-0 max-w-[640px] text-lg text-white" style={{ textShadow: "2px 2px 0 #000" }}>
          {nl.body}
        </p>
        <PixelButton tone="green" size="md" shadow="lg" className="px-[22px] py-4 text-xs" onClick={() => g.unlock("next")} aria-pressed={accepted}>
          {accepted ? nl.acceptedLabel : nl.acceptLabel}
        </PixelButton>
      </div>

      <div className="relative mx-auto mt-14 flex max-w-[1320px] flex-wrap items-stretch gap-[26px]">
        {/* Contacto + CV */}
        <div
          className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 border-4 border-cream bg-panel p-[22px] text-cream"
          style={{ boxShadow: "6px 6px 0 #000" }}
        >
          <p className="m-0 font-pixel text-[11px] text-gold">{nl.connectTitle}</p>
          {LINKS.map((l) => (
            <a
              key={l.href}
              {...linkProps(l.href)}
              className="flex min-h-11 flex-wrap items-center justify-between gap-2.5 border-[3px] border-line p-3 text-base text-cream no-underline [overflow-wrap:anywhere] hover:border-sky"
            >
              <span className="font-pixel text-[10px] text-sky">{l.label}</span>
              {l.display}
              {isExternal(l.href) && <span className="sr-only">{common.newTabNote}</span>}
            </a>
          ))}
          <PixelButton href={profile.cv.href} download={profile.cv.fileName} tone="gold" size="md" shadow="lg" className="mt-1.5 p-4">
            {nl.cvLabel}
          </PixelButton>
        </div>

        <ContactForm />
      </div>

      {/* Créditos */}
      <footer
        className="relative -mx-6 mt-[60px] flex flex-col items-center gap-3.5 border-t-[6px] border-black bg-ink px-6 pt-[30px] pb-9 text-center"
        style={{ boxShadow: "0 -6px 0 #ffd23f" }}
      >
        <div
          className="mb-2 flex max-w-[760px] flex-wrap items-center justify-center gap-x-5 gap-y-3.5 border-4 border-black bg-cream px-5 py-[18px] text-ink"
          style={{ boxShadow: "6px 6px 0 #ffd23f" }}
        >
          <p className="m-0 flex-[1_1_300px] font-title leading-[1.25] font-bold" style={{ fontSize: "clamp(20px, 2.4vw, 28px)" }}>
            {nl.closingPhrase}
          </p>
          <div className="flex items-end gap-3.5">
            {nl.closingSprites.map((s) => (
              <div key={s.sprite} className="flex flex-col items-center gap-1.5">
                <Sprite name={s.sprite} scale={4} alt={s.alt} />
                <span aria-hidden="true" className="font-pixel text-[7px]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="flex flex-wrap items-end justify-center gap-3.5">
          {nl.creditSprites.map((s) => (
            <Sprite key={s} name={s} scale={3} />
          ))}
        </div>

        <p className="m-0 font-title font-bold text-gold" style={{ fontSize: "clamp(18px, 2.2vw, 26px)" }}>
          {nl.finalPhrase}
        </p>
        <PixelButton href={`#${worlds[0].anchor}`} tone="cream" size="md" shadow="none" className="px-3 py-2.5">
          {nl.backToStart}
        </PixelButton>
        <p className="m-0 font-pixel text-[9px] text-muted-2">{profile.copyright}</p>
      </footer>
    </section>
  );
}

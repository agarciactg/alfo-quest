"use client";

// ⚠️ TEMPORAL (Fase 1). Banco de pruebas de la base: tokens, fuentes,
// componentes UI, sprites, sonido y logros. Se reemplaza en la Fase 2 por
// el HUD y el Mundo 00. Las etiquetas de aquí son de desarrollo, no contenido.

import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { PixelButton, type PixelTone } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldDivider } from "@/components/ui/WorldDivider";
import { useGame } from "@/context/GameContext";
import { achievements } from "@/data/achievements";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { hudUi } from "@/data/ui";
import { worlds } from "@/data/worlds";
import { SHEETS, SPRITES, type SheetName, type SpriteName } from "@/lib/sprites";

const TOKENS = [
  ["ink", "#070d1f"],
  ["panel", "#0e1530"],
  ["cream", "#f7f3e3"],
  ["muted", "#c9d0ee"],
  ["gold", "#ffd23f"],
  ["red", "#e8412c"],
  ["blue", "#1f6fe0"],
  ["cyan", "#3fd0ff"],
  ["pink", "#ff3d8b"],
  ["green", "#3cbf4a"],
  ["moto", "#ffc400"],
  ["water", "#12c7c0"],
] as const;

const BUTTON_TONES: PixelTone[] = ["gold", "red", "green", "cream", "cyan", "orange", "moto", "off", "dark", "outline", "outlineGold"];

function Heading({ children }: { children: string }) {
  return <h2 className="font-pixel text-[11px] text-gold">{children}</h2>;
}

export function BasePreview() {
  const g = useGame();

  return (
    <main className="mx-auto flex max-w-[1320px] flex-col gap-10 px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-4">
        <p className="font-pixel text-[10px] tracking-[2px] text-sky">FASE 1 · BANCO DE PRUEBAS (TEMPORAL)</p>
        <h1
          className="font-pixel leading-[1.05] text-gold"
          style={{ fontSize: "clamp(36px, 9vw, 112px)", textShadow: "6px 6px 0 #e8412c, 12px 12px 0 #000" }}
        >
          {profile.heroName}
        </h1>
        <p className="font-title text-[clamp(22px,3.4vw,40px)] font-bold tracking-[3px]" style={{ textShadow: "4px 4px 0 #000" }}>
          {profile.gameTitle}
        </p>
        <p className="max-w-[560px] text-lg text-muted">
          Space Grotesk para lectura · Pixelify Sans para títulos · Press Start 2P para HUD y botones.
        </p>
      </header>

      <section className="flex flex-col gap-4" aria-labelledby="t-tokens">
        <Heading>TOKENS</Heading>
        <ul id="t-tokens" className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3">
          {TOKENS.map(([name, hex]) => (
            <li key={name} className="flex items-center gap-3 border-[3px] border-black bg-panel p-2">
              <span className="block size-8 shrink-0 border-[3px] border-black" style={{ background: hex }} />
              <span className="font-pixel text-[8px] leading-[1.8]">
                {name}
                <br />
                <span className="text-muted-2">{hex}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>PIXEL BUTTON</Heading>
        <div className="flex flex-wrap gap-3">
          {BUTTON_TONES.map((t) => (
            <PixelButton key={t} tone={t} onClick={() => g.sfx("click")}>
              {t.toUpperCase()}
            </PixelButton>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <PixelButton tone="red" size="xl" shadow="lg" href={`#${worlds[1].anchor}`}>
            <span style={{ animation: "blink 1s steps(1) infinite" }}>▶</span> START GAME
          </PixelButton>
          <PixelButton tone="gold" size="xs" href={profile.cv.href} download={profile.cv.fileName}>
            ▼ CV PDF
          </PixelButton>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>SONIDO Y LOGROS (CONTEXTO)</Heading>
        <div className="flex flex-wrap items-center gap-3">
          <PixelButton tone="outlineGold" onClick={() => g.openPanel("logros")} aria-label={hudUi.achievementsAria}>
            <Sprite name="star" scale={2} /> {g.badgeCount}/{g.badgeTotal}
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
              <label className="flex items-center gap-2 font-pixel text-[9px] text-muted-2">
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
        </div>
        <div className="flex flex-wrap gap-2">
          {(["click", "coin", "bubble", "unlock", "moto", "plane", "step"] as const).map((s) => (
            <PixelButton key={s} tone="cream" size="xs" shadow="none" onClick={() => g.sfx(s)}>
              SFX {s.toUpperCase()}
            </PixelButton>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {achievements.map((a) => (
            <PixelButton key={a.id} tone={g.hasBadge(a.id) ? "green" : "dark"} size="xs" onClick={() => g.unlock(a.id)}>
              {g.hasBadge(a.id) ? "✓ " : ""}
              {a.name}
            </PixelButton>
          ))}
          <PixelButton tone="cream" size="xs" onClick={g.findSecret}>
            {g.secretFound ? "✓ " : ""}LUNA
          </PixelButton>
        </div>
        <p className="font-pixel text-[9px] leading-[1.8] text-muted-2" role="status">
          PANEL: {g.panel ?? "—"} · TOAST: {g.toast ? `${g.toast.title} ${g.toast.name}` : "—"}
        </p>
        {g.panel && (
          <PixelButton tone="red" size="xs" onClick={g.closePanel}>
            ✕ CERRAR PANEL
          </PixelButton>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <Heading>PIXEL PANEL</Heading>
        <div className="flex flex-wrap gap-6">
          <PixelPanel className="flex flex-[1_1_300px] flex-col gap-2 p-5">
            <p className="font-pixel text-[11px] text-gold">FICHA DEL JUGADOR</p>
            <p>{profile.fullName}</p>
          </PixelPanel>
          <PixelPanel tone="cream" className="flex flex-[1_1_300px] flex-col gap-2 p-5">
            <p className="font-pixel text-[10px] text-[#8a2a6a]">OBJETO SELECCIONADO</p>
            <p className="font-title text-[28px] font-bold leading-[1.15]">{skills[0].name}</p>
          </PixelPanel>
          <PixelPanel tone="dark" borderColor="#ffc400" className="flex-[1_1_300px] p-5">
            <p className="font-pixel text-[10px] text-moto">BORDE PERSONALIZADO</p>
          </PixelPanel>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>SPRITES (×4)</Heading>
        <ul className="flex flex-wrap items-end gap-4">
          {(Object.keys(SPRITES) as SpriteName[]).map((n) => (
            <li key={n} className="flex flex-col items-center gap-2">
              <Sprite name={n} scale={4} alt={n} />
              <span className="font-pixel text-[7px] text-muted-2">{n}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>ANIMATED SPRITE (×5)</Heading>
        <ul className="flex flex-wrap items-end gap-6">
          {(Object.keys(SHEETS) as SheetName[]).map((s) => (
            <li key={s} className="flex flex-col items-center gap-2">
              <AnimatedSprite sheet={s} scale={5} alt={s} />
              <span className="font-pixel text-[7px] text-muted-2">{s}</span>
            </li>
          ))}
          <li className="flex flex-col items-center gap-2">
            <AnimatedSprite sheet="andres-ride" scale={4} playing={false} alt="andres-ride en pausa" />
            <span className="font-pixel text-[7px] text-muted-2">playing=false</span>
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>WORLD DIVIDER</Heading>
        <div className="-mx-4 flex flex-col gap-2 sm:-mx-6">
          {worlds.map((w) => (w.dividerColor ? <WorldDivider key={w.num} color={w.dividerColor} /> : null))}
        </div>
      </section>

      <section className="flex flex-col gap-2 font-pixel text-[9px] leading-[1.8] text-muted-2">
        <Heading>DATOS</Heading>
        <p>
          MUNDOS {worlds.length} · LOGROS {achievements.length} · OBJETOS {skills.length} · MISIONES {projects.length}
        </p>
      </section>
    </main>
  );
}

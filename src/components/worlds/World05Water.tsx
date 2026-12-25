"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { PixelButton } from "@/components/ui/PixelButton";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { canUseGameKey } from "@/lib/keyboard";
import { DEFAULT_SPRITE_FPS, type SpriteScale } from "@/lib/sprites";
import { BUBBLES } from "@/lib/waterScenery";

// NIVEL 05 · THE WATER WORLD — escena submarina (referencia: sección #nivel-05).
// Rayos de luz, burbujas, peces, algas y coral en CSS; el pez dorado da WATER EXPLORER.
//
// Juego: Andrés nada solo de lado a lado. Con el mundo 05 a la vista, ◀ ▶ cambian
// de sentido y, mantenidas, dan TURBO; ▲ suelta burbujas. Si toca el pez dorado
// (o se pulsa), lo atrapa y el pez escapa a otro sitio. Tocarlo solo cuenta
// cuando el visitante ya tomó el control (el nado automático no regala el logro). En móvil, botones mantenibles.
// Delfines de fondo en ambos sentidos y uno que salta sobre la superficie.
// La posición se escribe por ref en un bucle rAF; con movimiento reducido no nada solo.


/** Peces de fondo: [top, escala, duración, retraso] de la referencia. */
const FISH: { top: string; scale: SpriteScale; dur: number; delay: number }[] = [
  { top: "18%", scale: 4, dur: 22, delay: 0 },
  { top: "30%", scale: 3, dur: 30, delay: 6 },
  { top: "62%", scale: 5, dur: 26, delay: 3 },
  { top: "72%", scale: 3, dur: 34, delay: 12 },
];

/** Delfines de fondo: dir 1 → hacia la derecha, -1 → hacia la izquierda. */
const DOLPHINS: { top: string; scale: SpriteScale; dir: 1 | -1; dur: number; delay: number; arc: number }[] = [
  { top: "22%", scale: 4, dir: 1, dur: 17, delay: 0, arc: 2.4 },
  { top: "44%", scale: 3, dir: -1, dur: 21, delay: 4, arc: 2 },
  { top: "56%", scale: 4, dir: -1, dur: 25, delay: 13, arc: 2.8 },
  { top: "82%", scale: 3, dir: 1, dur: 19, delay: 8, arc: 1.8 },
];

const RAYS = [
  { left: "12%", width: 90, alpha: 0.5, fade: "70%", anim: "rays 5s steps(6) infinite" },
  { left: "42%", width: 60, alpha: 0.45, fade: "60%", anim: "rays 6s steps(6) 1s infinite" },
  { left: "74%", width: 110, alpha: 0.4, fade: "65%", anim: "rays 7s steps(6) 2s infinite" },
];

/** Nadador: sprite 32x9 a escala 4. */
const SWIM_SCALE = 4;
const SWIM_W = 32 * SWIM_SCALE;
const SWIM_TOP = 34;
/** Botón del pez dorado: 11 px × 6 + padding. */
const FISH_W = 11 * 6 + 12;
const CRUISE = 80; // px/s
const TURBO = 320;
const ACCEL = 700; // px/s²
const TURBO_ON = 170;
const BURST_S = 0.7;
const BUBBLE_MS = 1600;
const MAX_BUBBLES = 28;

interface BlownBubble {
  id: number;
  x: number;
  y: number;
  dx: number;
  size: number;
  delay: number;
}

export function World05Water() {
  const { worlds, waterWorld } = useContent();
  const world = worlds[5];
  const sw = waterWorld.swim;
  const g = useGame();
  const [turbo, setTurbo] = useState(false);
  const [caught, setCaught] = useState(0);
  const [blown, setBlown] = useState(0);
  const [bubbles, setBubbles] = useState<readonly BlownBubble[]>([]);
  /** Posición del pez dorado como fracción del carril (0 = izquierda, 1 = derecha). */
  const [fishAt, setFishAt] = useState(1);
  const root = useRef<HTMLElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  const swimmer = useRef<HTMLDivElement>(null);
  const flip = useRef<HTMLDivElement>(null);
  const wake = useRef<HTMLDivElement>(null);
  const fishBtn = useRef<HTMLButtonElement>(null);
  const bubbleId = useRef(0);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const eng = useRef({ x: 0, dir: 1 as 1 | -1, hold: 0 as -1 | 0 | 1, burst: 0, speed: 0, w: 0, last: 0, raf: 0, turbo: false, reduced: false, played: false });

  // Funciones vivas para los manejadores del bucle (que se registran una sola vez).
  const api = useRef({ catchFish: () => {}, blow: () => {} });

  const catchFish = () => {
    const e = eng.current;
    g.sfx("bubble");
    g.unlock("water");
    setCaught((n) => n + 1);
    // El pez escapa a la mitad del carril donde no está Andrés.
    const left = e.w > 0 && e.x + SWIM_W / 2 > e.w / 2;
    setFishAt(left ? 0.05 + Math.random() * 0.3 : 0.65 + Math.random() * 0.35);
  };

  const blow = () => {
    const e = eng.current;
    e.played = true;
    const mx = e.dir > 0 ? e.x + SWIM_W - 8 : e.x + 4;
    const batch: BlownBubble[] = [0, 1, 2, 3, 4].map((i) => ({
      id: ++bubbleId.current,
      x: mx + Math.round(Math.random() * 6),
      y: SWIM_TOP + 6,
      dx: Math.round(Math.random() * 24 - 12 + e.dir * 10),
      size: [6, 10, 8, 12, 6][i],
      delay: i * 0.09,
    }));
    const ids = new Set(batch.map((b) => b.id));
    setBubbles((prev) => [...prev, ...batch].slice(-MAX_BUBBLES));
    setBlown((n) => n + 1);
    g.sfx("bubble");
    const t = setTimeout(() => {
      timers.current.delete(t);
      setBubbles((prev) => prev.filter((b) => !ids.has(b.id)));
    }, BUBBLE_MS);
    timers.current.add(t);
  };

  useEffect(() => {
    api.current = { catchFish, blow };
  });

  // Bucle del nadador (solo con el mundo a la vista) y teclado (con ≥30 % visible).
  useEffect(() => {
    const section = root.current;
    const laneEl = lane.current;
    if (!section || !laneEl) return;
    const e = eng.current;
    const pending = timers.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    e.reduced = mq.matches;
    const onMq = () => (e.reduced = mq.matches);
    mq.addEventListener("change", onMq);

    const measure = () => {
      e.w = laneEl.clientWidth;
      e.x = Math.min(e.x, Math.max(0, e.w - SWIM_W));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(laneEl);

    let touching = false;
    const step = (t: number) => {
      const dt = Math.min(0.05, (t - e.last) / 1000 || 0.016);
      e.last = t;
      if (e.hold) e.dir = e.hold;
      e.burst = Math.max(0, e.burst - dt);
      const target = e.hold || e.burst > 0 ? TURBO : e.reduced ? 0 : CRUISE;
      const d = target - e.speed;
      e.speed += Math.sign(d) * Math.min(Math.abs(d), ACCEL * dt);
      e.x += e.dir * e.speed * dt;
      const max = Math.max(0, e.w - SWIM_W);
      if (e.x >= max) {
        e.x = max;
        if (!e.hold) e.dir = -1;
      } else if (e.x <= 0) {
        e.x = 0;
        if (!e.hold) e.dir = 1;
      }
      const tb = e.speed > TURBO_ON;
      if (tb !== e.turbo) {
        e.turbo = tb;
        setTurbo(tb);
      }
      if (swimmer.current) swimmer.current.style.transform = `translate3d(${e.x}px,0,0)`;
      if (flip.current) flip.current.style.transform = `scaleX(${e.dir})`;
      if (wake.current) wake.current.style.opacity = String(Math.max(0, (e.speed - CRUISE) / (TURBO - CRUISE)));

      // ¿La cabeza de Andrés toca el pez dorado?
      const f = fishBtn.current;
      if (f) {
        const head0 = e.dir > 0 ? e.x + SWIM_W * 0.7 : e.x;
        const head1 = e.dir > 0 ? e.x + SWIM_W : e.x + SWIM_W * 0.3;
        const hit = head1 > f.offsetLeft + 10 && head0 < f.offsetLeft + f.offsetWidth - 10;
        if (hit && !touching && e.played) api.current.catchFish();
        touching = hit;
      }
      e.raf = requestAnimationFrame(step);
    };
    const run = (on: boolean) => {
      if (on && !e.raf) {
        e.last = performance.now();
        e.raf = requestAnimationFrame(step);
      } else if (!on && e.raf) {
        cancelAnimationFrame(e.raf);
        e.raf = 0;
      }
    };

    let active = false;
    const io = new IntersectionObserver(
      ([en]) => {
        run(en.isIntersecting);
        active = en.intersectionRatio >= 0.3;
        if (!active) e.hold = 0;
      },
      { threshold: [0, 0.3, 0.6] },
    );
    io.observe(section);

    const down = (ev: KeyboardEvent) => {
      if (!active || !canUseGameKey(ev)) return;
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
        ev.preventDefault();
        e.played = true;
        e.hold = ev.key === "ArrowRight" ? 1 : -1;
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (!ev.repeat) api.current.blow();
      }
    };
    const up = (ev: KeyboardEvent) => {
      if ((ev.key === "ArrowRight" && e.hold > 0) || (ev.key === "ArrowLeft" && e.hold < 0)) e.hold = 0;
    };
    const release = () => (e.hold = 0);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", release);
    return () => {
      run(false);
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener("change", onMq);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", release);
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, []);

  /** Botones mantenibles (móvil y ratón). Con teclado (Enter) dan un empujón de turbo. */
  const press = (dir: 1 | -1) => {
    eng.current.played = true;
    eng.current.hold = dir;
  };
  const releaseHold = () => {
    eng.current.hold = 0;
  };
  const nudge = (dir: 1 | -1, ev: MouseEvent) => {
    if (ev.detail !== 0) return; // clic de ratón/toque: ya lo hizo pointerdown
    eng.current.played = true;
    eng.current.dir = dir;
    eng.current.burst = BURST_S;
  };

  return (
    <section
      ref={root}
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

          {/* Delfines juguetones, en ambos sentidos */}
          {DOLPHINS.map((d) => (
            <div
              key={d.top}
              className="absolute left-0"
              style={{
                top: d.top,
                animation: `dolphin-x ${d.dur}s linear ${d.delay}s infinite${d.dir < 0 ? " reverse" : ""}`,
              }}
            >
              <div style={{ animation: `dolphin-arc ${d.arc}s ease-in-out infinite` }}>
                <div style={{ transform: d.dir < 0 ? "scaleX(-1)" : undefined }}>
                  <AnimatedSprite sheet="dolphin-swim" scale={d.scale} fps={5} />
                </div>
              </div>
            </div>
          ))}

          {/* Delfín que salta sobre la superficie */}
          <div className="absolute top-[-40px] left-[18%]" style={{ animation: "dolphin-leap 9s linear 2s infinite", opacity: 0 }}>
            <AnimatedSprite sheet="dolphin-swim" scale={4} fps={6} />
          </div>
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

        {/* Marcador y ayuda de teclado */}
        <div className="flex flex-wrap items-center justify-between gap-3 font-pixel text-[9px] leading-[1.8] text-[#e6fbff] [text-shadow:2px_2px_0_#04203f]">
          <p className="m-0 hidden items-center gap-2.5 pointer-fine:flex">
            <span>{sw.controlsLabel}</span>
            <span className="border-[3px] border-black bg-cream px-2 py-1.5 text-ink [text-shadow:none]">{sw.controlsHint}</span>
          </p>
          <p className="m-0 flex flex-wrap gap-x-4">
            <span>
              {sw.fishLabel} <span className="text-gold">{`×${caught}`}</span>
            </span>
            <span>
              {sw.bubblesLabel} <span className="text-gold">{`×${blown}`}</span>
            </span>
            <span aria-hidden="true" style={{ color: turbo ? "#ffd23f" : "rgba(230,251,255,.35)" }}>
              {sw.turboLabel}
            </span>
          </p>
        </div>

        {/* Carril: Andrés nadando y el pez dorado */}
        <div ref={lane} className="relative h-[120px]">
          <button
            key={caught}
            ref={fishBtn}
            type="button"
            onClick={catchFish}
            aria-label={waterWorld.fishLabel}
            className="absolute top-5 cursor-pointer border-0 bg-transparent p-1.5"
            style={{ left: `calc(${fishAt} * (100% - ${FISH_W}px))`, animation: "pop .25s steps(3), bob 1.2s steps(3) .25s infinite" }}
          >
            <Sprite name="fish2" scale={6} />
          </button>

          <div ref={swimmer} className="pointer-events-none absolute left-0" style={{ top: SWIM_TOP }}>
            <div ref={flip}>
              {/* Estela del turbo (detrás, en el lado de los pies) */}
              <div
                ref={wake}
                aria-hidden="true"
                className="motion-only absolute top-1/2 right-full h-5 w-[70px] -translate-y-1/2 opacity-0"
                style={{
                  background: "repeating-linear-gradient(180deg, rgba(230,251,255,.85) 0 3px, transparent 3px 8px)",
                  maskImage: "linear-gradient(90deg, transparent, #000)",
                }}
              />
              <AnimatedSprite sheet="andres-swim" scale={SWIM_SCALE} fps={turbo ? 8 : DEFAULT_SPRITE_FPS} alt={waterWorld.swimmerAlt} />
            </div>
          </div>

          {/* Burbujas que suelta Andrés */}
          {bubbles.map((b) => (
            <span
              key={b.id}
              aria-hidden="true"
              className="pointer-events-none absolute border-2"
              style={
                {
                  left: b.x,
                  top: b.y,
                  width: b.size,
                  height: b.size,
                  borderColor: "rgba(230,251,255,.9)",
                  background: "rgba(255,255,255,.2)",
                  "--dx": `${b.dx}px`,
                  animation: `bubble-up 1.3s ease-out ${b.delay}s both`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Controles (móvil y ratón; en escritorio también las flechas) */}
        <div role="group" aria-label={sw.controlsAria} className="flex flex-wrap gap-3 [&>*]:flex-[1_1_120px] [&>*]:touch-none [&>*]:select-none">
          <PixelButton
            tone="cream"
            size="sm"
            shadow="md"
            onPointerDown={() => press(-1)}
            onPointerUp={releaseHold}
            onPointerLeave={releaseHold}
            onPointerCancel={releaseHold}
            onClick={(ev) => nudge(-1, ev)}
          >
            {sw.leftLabel}
          </PixelButton>
          <PixelButton tone="cyan" size="sm" shadow="md" onClick={blow} className="max-sm:order-last max-sm:basis-full">
            {sw.bubblesButton}
          </PixelButton>
          <PixelButton
            tone="cream"
            size="sm"
            shadow="md"
            onPointerDown={() => press(1)}
            onPointerUp={releaseHold}
            onPointerLeave={releaseHold}
            onPointerCancel={releaseHold}
            onClick={(ev) => nudge(1, ev)}
          >
            {sw.rightLabel}
          </PixelButton>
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

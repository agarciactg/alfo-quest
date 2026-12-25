"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { MOTION_QUERIES, gsap, useGSAP } from "@/lib/gsap";
import { canUseGameKey } from "@/lib/keyboard";
import { HILLS, MOUNTAINS, type TerrainLayer } from "@/lib/riderTerrain";
import type { SpriteScale } from "@/lib/sprites";

// NIVEL 03 · THE RIDER — carretera con parallax (referencia: sección #nivel-03).
// Encender la moto reanuda el parallax (GSAP), el sonido y desbloquea
// ROAD EXPLORER; apagarla lo pausa. Con movimiento reducido no hay bucles.
//
// Pilotaje: la velocidad (0–120) escala el parallax (timeScale del timeline).
// Escritorio, con el mundo 03 a la vista: ▶ acelera (enciende si hace falta),
// ◀ frena, ▲ caballito. Móvil: botones que se pueden mantener pulsados.
// Velocidad y distancia se escriben en el DOM por ref (sin re-render por frame).

const CLOUDS: SpriteScale[] = [4, 3, 5, 4];
/** Duración de una vuelta completa (-50 % del ancho) por capa, como en la referencia. */
const SPEEDS = { clouds: 60, mountains: 40, hills: 18, front: 10 } as const;
/** Las rayas de la carretera recorren 120 px en 0,35 s. */
const ROAD_PERIOD = 0.35;
const ROAD_SHIFT = 120;
/** Ciclo de atardecer (24 s en la referencia, ida y vuelta). */
const DUSK_HALF = 12;

/** Velocidad de crucero: la del parallax original (timeScale 1). */
const CRUISE = 60;
const MAX_SPEED = 120;
const ACCEL = 45; // km/h por segundo con el acelerador
const BRAKE = 90;
const SETTLE = 25; // hacia crucero sin tocar nada
/** El cuentakilómetros va acelerado para que se vea avanzar. */
const DISTANCE_FACTOR = 30;
const WHEELIE_MS = 700;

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
  const { riderWorld } = useContent();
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
  const { worlds, riderWorld } = useContent();
  const world = worlds[3];
  const dr = riderWorld.drive;
  const g = useGame();
  const [riding, setRiding] = useState(false);
  const [moving, setMoving] = useState(false);
  const [wheelie, setWheelie] = useState(false);
  const [wheelies, setWheelies] = useState(0);
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const speedText = useRef<HTMLSpanElement>(null);
  const distText = useRef<HTMLSpanElement>(null);
  const streaks = useRef<HTMLDivElement>(null);
  const eng = useRef({ speed: 0, km: 0, throttle: 0 as -1 | 0 | 1, raf: 0, last: 0, moving: false, wheelieT: 0 as ReturnType<typeof setTimeout> | 0 });
  const playState = moving ? "running" : "paused";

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

  // Funciones vivas para los manejadores del motor (que se registran una sola vez).
  const api = useRef({ start: () => {}, wheelie: () => {} });

  const startEngine = () => {
    if (riding) return;
    setRiding(true);
    g.sfx("moto");
    g.unlock("road");
  };
  const stopEngine = () => {
    setRiding(false);
    g.sfx("click");
  };
  const toggleRide = () => (riding ? stopEngine() : startEngine());

  const doWheelie = () => {
    const e = eng.current;
    if (!riding || e.speed < 5 || e.wheelieT) return;
    setWheelie(true);
    setWheelies((n) => n + 1);
    g.sfx("moto");
    e.wheelieT = setTimeout(() => {
      e.wheelieT = 0;
      setWheelie(false);
    }, WHEELIE_MS);
  };

  useEffect(() => {
    api.current = { start: startEngine, wheelie: doWheelie };
  });

  // Bucle del motor: solo con la moto encendida.
  useEffect(() => {
    const e = eng.current;
    const paint = () => {
      if (speedText.current) speedText.current.textContent = String(Math.round(e.speed)).padStart(3, "0");
      if (distText.current) distText.current.textContent = e.km.toFixed(1);
      if (streaks.current) streaks.current.style.opacity = String(Math.max(0, (e.speed - 85) / 35));
    };
    if (!riding) {
      cancelAnimationFrame(e.raf);
      e.raf = 0;
      e.speed = 0;
      e.throttle = 0;
      tl.current?.paused(true);
      e.moving = false;
      paint();
      return;
    }
    const step = (t: number) => {
      const dt = Math.min(0.05, (t - e.last) / 1000 || 0.016);
      e.last = t;
      if (e.throttle > 0) e.speed = Math.min(MAX_SPEED, e.speed + ACCEL * dt);
      else if (e.throttle < 0) e.speed = Math.max(0, e.speed - BRAKE * dt);
      else if (e.speed > 0 && e.speed !== CRUISE) {
        // Sin tocar nada vuelve a crucero (si no está parada del todo).
        const d = CRUISE - e.speed;
        e.speed += Math.sign(d) * Math.min(Math.abs(d), SETTLE * dt);
      }
      e.km += (e.speed * dt * DISTANCE_FACTOR) / 3600;

      const t2 = tl.current;
      if (t2) {
        if (e.speed <= 0.5) t2.paused(true);
        else {
          t2.timeScale(e.speed / CRUISE);
          if (t2.paused()) t2.paused(false);
        }
      }
      const mv = e.speed > 0.5;
      if (mv !== e.moving) {
        e.moving = mv;
        setMoving(mv);
      }
      paint();
      e.raf = requestAnimationFrame(step);
    };
    // Al encender arranca desde parado y sube sola a crucero.
    e.speed = Math.max(e.speed, 1);
    e.last = performance.now();
    e.raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(e.raf);
      e.raf = 0;
    };
  }, [riding]);

  // Teclado: con el mundo 03 a la vista.
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const e = eng.current;
    let active = false;
    const io = new IntersectionObserver(
      ([en]) => {
        active = en.intersectionRatio >= 0.3;
        if (!active) e.throttle = 0;
      },
      { threshold: [0, 0.3, 0.6] },
    );
    io.observe(section);
    const down = (ev: KeyboardEvent) => {
      if (!active || !canUseGameKey(ev)) return;
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        api.current.start();
        e.throttle = 1;
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        e.throttle = -1;
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (!ev.repeat) api.current.wheelie();
      }
    };
    const up = (ev: KeyboardEvent) => {
      if ((ev.key === "ArrowRight" && e.throttle > 0) || (ev.key === "ArrowLeft" && e.throttle < 0)) e.throttle = 0;
    };
    const release = () => (e.throttle = 0);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", release);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", release);
      if (e.wheelieT) clearTimeout(e.wheelieT);
    };
  }, []);

  /** Botones mantenibles (móvil y ratón). Con teclado (Enter) dan un empujón. */
  const press = (dir: 1 | -1) => {
    if (dir > 0) startEngine();
    eng.current.throttle = dir;
  };
  const releaseThrottle = () => {
    eng.current.throttle = 0;
  };
  const nudge = (dir: 1 | -1, ev: MouseEvent) => {
    if (ev.detail !== 0) return; // clic de ratón/toque: ya lo hizo pointerdown
    if (dir > 0) startEngine();
    const e = eng.current;
    e.speed = Math.max(0, Math.min(MAX_SPEED, e.speed + dir * 20));
  };

  return (
    <section
      ref={root}
      id={world.anchor}
      data-world={world.index}
      className="world-section relative px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-[1_1_480px] flex-col gap-3">
            <WorldHeader world={world} introColor="#cfe8dc" />
            <p className="m-0 hidden items-center gap-2.5 font-pixel text-[9px] text-moto pointer-fine:flex">
              <span>{dr.controlsLabel}</span>
              <span className="border-[3px] border-black bg-cream px-2 py-1.5 text-ink">{dr.controlsHint}</span>
            </p>
          </div>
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
          {/* Líneas de velocidad (aparecen por encima de 85 km/h) */}
          <div
            ref={streaks}
            aria-hidden="true"
            className="motion-only pointer-events-none absolute inset-x-0 bottom-[150px] h-[120px] opacity-0"
            style={{
              background: "repeating-linear-gradient(180deg, transparent 0 18px, rgba(255,255,255,.55) 18px 20px, transparent 20px 34px)",
              maskImage: "linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent)",
            }}
          />

          <div className="absolute bottom-10 left-[12%]" style={{ animation: "bob .5s steps(2) infinite", animationPlayState: playState }}>
            <div
              style={{
                transform: wheelie ? "rotate(-14deg)" : "none",
                transformOrigin: "20% 100%",
                transition: "transform .18s steps(3)",
              }}
            >
              <AnimatedSprite sheet="andres-ride" scale={5} playing={moving} alt={wheelie ? riderWorld.riderWheelieAlt : riderWorld.riderAlt} />
            </div>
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
            <br />
            <span aria-hidden="true">
              {dr.speedLabel} <span ref={speedText} className="text-gold">000</span> {dr.speedUnit}
              <br />
              {dr.distanceLabel} <span ref={distText} className="text-gold">0.0</span> {dr.distanceUnit}
              <br />
              {dr.wheelieLabel} <span className="text-gold">{`×${wheelies}`}</span>
            </span>
          </div>
        </div>

        {/* Controles (sirven en móvil y con ratón; en escritorio también las flechas) */}
        <div role="group" aria-label={dr.controlsAria} className="flex flex-wrap gap-3 [&>*]:flex-[1_1_120px] [&>*]:touch-none [&>*]:select-none">
          <PixelButton
            tone="outline"
            size="sm"
            shadow="md"
            onPointerDown={() => press(-1)}
            onPointerUp={releaseThrottle}
            onPointerLeave={releaseThrottle}
            onPointerCancel={releaseThrottle}
            onClick={(ev) => nudge(-1, ev)}
          >
            {dr.brakeLabel}
          </PixelButton>
          <PixelButton tone="cream" size="sm" shadow="md" onClick={doWheelie}>
            {dr.wheelieButton}
          </PixelButton>
          <PixelButton
            tone="moto"
            size="sm"
            shadow="md"
            onPointerDown={() => press(1)}
            onPointerUp={releaseThrottle}
            onPointerLeave={releaseThrottle}
            onPointerCancel={releaseThrottle}
            onClick={(ev) => nudge(1, ev)}
          >
            {dr.throttleLabel}
          </PixelButton>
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

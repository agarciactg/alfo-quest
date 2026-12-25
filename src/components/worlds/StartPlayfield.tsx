"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { Sprite } from "@/components/ui/Sprite";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { startWorld as base } from "@/data/worlds";
import { canUseGameKey } from "@/lib/keyboard";

// Campo de juego de la pantalla de inicio (mundo 00).
// - Escritorio: ← → mueven a Andrés, ↑ salta; al golpear un bloque desde abajo,
//   el bloque </> suelta una moneda (y queda vacío) y la piedra se rompe y suelta
//   otra. ↓ y la rueda del ratón no se tocan: la página sigue bajando como siempre.
// - Táctil: cruceta discreta sobre el suelo (◀ ▶ mantenibles, ▲ salta), solo en
//   pantallas táctiles; también se pueden pulsar los bloques (Andrés salta en su sitio).
// El movimiento va en un bucle requestAnimationFrame que solo escribe `transform`
// (sin re-render por frame). Solo escucha el teclado con el mundo 00 a la vista,
// y nunca mientras se escribe en un campo o hay un diálogo abierto.

const FIELD_H = 300;
const HERO_W = 96; // dev ×6
const HERO_H = 144;
const BLOCK = 48;
/** Bloques (estructura, igual en todos los idiomas). */
const BLOCKS = base.blocks;
const ROW_W = BLOCK * BLOCKS.length;
/** Altura del salto en la que la cabeza toca la base de los bloques. */
const HIT_Y = FIELD_H - HERO_H - BLOCK;
const GRAVITY = 2400; // px/s²
const JUMP_V = Math.sqrt(2 * GRAVITY * (HIT_Y + 28)); // sube un poco más que los bloques
const SPEED = 280; // px/s

type Mode = "idle" | "walk" | "jump";

const DEBRIS = [
  { dx: "-46px", dy: "-70px", rot: "-200deg" },
  { dx: "46px", dy: "-70px", rot: "200deg" },
  { dx: "-34px", dy: "40px", rot: "-140deg" },
  { dx: "34px", dy: "40px", rot: "140deg" },
] as const;

interface StartPlayfieldProps {
  onCoins: (coins: number) => void;
}

export function StartPlayfield({ onCoins }: StartPlayfieldProps) {
  const { startWorld: sw } = useContent();
  const g = useGame();
  const fieldRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("idle");
  /** Bloques gastados: </> vacío o piedra rota. */
  const [spent, setSpent] = useState<readonly number[]>([]);
  /** Nº de golpes por bloque (reinicia la animación de golpe). */
  const [bumps, setBumps] = useState<Record<number, number>>({});
  /** Golpe en el que cada bloque soltó su moneda. */
  const [coinAt, setCoinAt] = useState<Record<number, number>>({});

  const phys = useRef({ cx: 0, y: 0, vy: 0, left: false, right: false, raf: 0, last: 0, noHit: false, mode: "idle" as Mode, half: 400, active: false });
  const spentRef = useRef(spent);
  const bumpsRef = useRef(bumps);

  useEffect(() => {
    spentRef.current = spent;
    bumpsRef.current = bumps;
  }, [spent, bumps]);

  const hitBlock = useCallback(
    (i: number) => {
      const kind = BLOCKS[i];
      const bump = (bumpsRef.current[i] ?? 0) + 1;
      bumpsRef.current = { ...bumpsRef.current, [i]: bump };
      setBumps(bumpsRef.current);
      if (spentRef.current.includes(i)) {
        g.sfx("click");
        return;
      }
      const next = [...spentRef.current, i];
      spentRef.current = next;
      setSpent(next);
      setCoinAt((c) => ({ ...c, [i]: bump }));
      onCoins(next.length);
      g.sfx(kind === "stone" ? "step" : "coin");
      if (kind === "stone") setTimeout(() => g.sfx("coin"), 90);
    },
    [g, onCoins],
  );

  const hitRef = useRef(hitBlock);
  const jumpRef = useRef<(noHit?: boolean) => void>(() => {});
  const moveRef = useRef<(dir: -1 | 1, on: boolean) => void>(() => {});
  useEffect(() => {
    hitRef.current = hitBlock;
  }, [hitBlock]);

  // Motor: física, ancho disponible y teclado (solo con el mundo 00 a la vista).
  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const p = phys.current;

    const place = () => {
      if (heroRef.current) heroRef.current.style.transform = `translate(${Math.round(p.cx)}px, ${-Math.round(p.y)}px)`;
    };

    /** Bloque sólido justo encima del centro del héroe (`cx`, relativo al centro). */
    const blockAbove = (cx: number) => {
      const i = Math.floor((cx + ROW_W / 2) / BLOCK);
      if (i < 0 || i >= BLOCKS.length) return null;
      if (BLOCKS[i] === "stone" && spentRef.current.includes(i)) return null; // piedra rota: hueco
      return i;
    };

    const step = (t: number) => {
      const dt = Math.min(0.05, (t - p.last) / 1000 || 0.016);
      p.last = t;
      const dir = (p.right ? 1 : 0) - (p.left ? 1 : 0);
      p.cx = Math.max(-p.half, Math.min(p.half, p.cx + dir * SPEED * dt));

      if (p.y > 0 || p.vy > 0) {
        p.vy -= GRAVITY * dt;
        p.y += p.vy * dt;
        if (!p.noHit && p.vy > 0 && p.y >= HIT_Y) {
          const i = blockAbove(p.cx);
          if (i !== null) {
            p.y = HIT_Y;
            p.vy = 0;
            hitRef.current(i);
          }
        }
        if (p.y <= 0) {
          p.y = 0;
          p.vy = 0;
          p.noHit = false;
        }
      }

      place();
      const m: Mode = p.y > 0 ? "jump" : dir ? "walk" : "idle";
      if (m !== p.mode) {
        p.mode = m;
        setMode(m);
      }
      p.raf = dir || p.y > 0 ? requestAnimationFrame(step) : 0;
    };

    const kick = () => {
      if (!p.raf) {
        p.last = performance.now();
        p.raf = requestAnimationFrame(step);
      }
    };

    const jump = (noHit = false) => {
      if (p.y === 0 && p.vy === 0) {
        p.vy = JUMP_V;
        p.noHit = noHit;
        kick();
      }
    };
    jumpRef.current = jump;
    moveRef.current = (dir, on) => {
      if (dir < 0) p.left = on;
      else p.right = on;
      if (on) kick();
    };

    const ro = new ResizeObserver(() => {
      p.half = Math.max(0, field.clientWidth / 2 - HERO_W / 2);
      p.cx = Math.max(-p.half, Math.min(p.half, p.cx));
      place();
    });
    ro.observe(field);

    const io = new IntersectionObserver(
      ([e]) => {
        p.active = e.intersectionRatio >= 0.3;
        if (!p.active) p.left = p.right = false;
      },
      { threshold: [0, 0.3, 0.6] },
    );
    const section = field.closest("section");
    if (section) io.observe(section);

    const usable = (e: KeyboardEvent) => p.active && canUseGameKey(e);

    const down = (e: KeyboardEvent) => {
      if (!usable(e)) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        if (e.key === "ArrowLeft") p.left = true;
        else p.right = true;
        kick();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!e.repeat) jump();
      }
      // ArrowDown: sin tocar → la página baja como siempre.
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") p.left = false;
      if (e.key === "ArrowRight") p.right = false;
    };
    const release = () => {
      p.left = p.right = false;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", release);
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", release);
      cancelAnimationFrame(p.raf);
      p.raf = 0;
    };
  }, []);

  /** Toque con teclado en la cruceta: un paso corto. */
  const nudge = (dir: -1 | 1) => {
    moveRef.current(dir, true);
    setTimeout(() => moveRef.current(dir, false), 170);
  };

  const heroAlt = mode === "jump" ? sw.heroJumpAlt : sw.heroAlt;

  return (
    // z-10: por encima del bloque de contenido (que en móvil llega hasta el suelo);
    // pointer-events-none para no tapar ese contenido: solo los botones reciben toques.
    <div ref={fieldRef} className="pointer-events-none absolute inset-x-6 bottom-[112px] z-10 h-[300px] xl:right-[2%] xl:left-[56%]">
      {/* Fila de bloques, centrada */}
      <div className="absolute top-0 left-1/2 flex -translate-x-1/2">
        {BLOCKS.map((kind, i) => {
          const bumpKey = bumps[i] ?? 0;
          const isSpent = spent.includes(i);
          const broken = kind === "stone" && isSpent;
          const label = kind === "stone" ? (broken ? sw.brokenBlockLabel : sw.stoneBlockLabel) : isSpent ? sw.emptyBlockLabel : sw.codeBlockLabel;

          let face: CSSProperties;
          if (broken) face = { background: "transparent", borderColor: "transparent" };
          else if (kind === "stone") face = { background: "#d9a25a", boxShadow: "inset 4px 4px 0 #f0c27a, inset -4px -4px 0 #9c6a35" };
          else if (isSpent) face = { background: "#5a6aa0", boxShadow: "inset 4px 4px 0 #7a8ac0, inset -4px -4px 0 #3a4a7a" };
          else face = { background: "#3fd0ff", boxShadow: "inset 4px 4px 0 #a8ecff, inset -4px -4px 0 #1f8fb8" };

          return (
            <button
              key={i}
              type="button"
              onClick={() => {
                hitBlock(i);
                jumpRef.current(true);
              }}
              aria-label={label}
              aria-disabled={isSpent || undefined}
              className="pointer-events-auto relative size-12 cursor-pointer border-0 bg-transparent p-0"
            >
              <span
                key={bumpKey}
                className="flex size-full items-center justify-center border-4 border-black font-pixel text-[10px] text-ink"
                style={{ ...face, animation: bumpKey && !broken ? "bump .24s steps(3)" : undefined }}
              >
                {kind === "code" && !isSpent ? "</>" : ""}
              </span>

              {broken && coinAt[i] === bumpKey && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {DEBRIS.map((d, k) => (
                    <span
                      key={k}
                      className="absolute top-4 left-4 size-4 border-2 border-black opacity-0"
                      style={{ background: "#d9a25a", "--dx": d.dx, "--dy": d.dy, "--rot": d.rot, animation: "debris .6s steps(6)" } as CSSProperties}
                    />
                  ))}
                </span>
              )}

              {coinAt[i] === bumpKey && (
                <span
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

      {/* Andrés */}
      <div
        ref={heroRef}
        role="img"
        aria-label={heroAlt}
        className="absolute bottom-0 left-[calc(50%-48px)]"
        style={{ width: HERO_W, height: HERO_H }}
      >
        {mode === "walk" ? (
          <AnimatedSprite sheet="andres-walk" scale={6} fps={7} />
        ) : (
          <Sprite name={mode === "jump" ? "dev_jump" : "dev"} scale={6} eager />
        )}
      </div>

      {/* Cruceta táctil, sobre el suelo de piedra (solo pantallas táctiles) */}
      <div
        role="group"
        aria-label={sw.touch.aria}
        className="pointer-events-none absolute inset-x-0 top-[calc(100%+34px)] hidden justify-between pointer-coarse:flex"
      >
        <div className="flex gap-3">
          <PadButton label={sw.touch.left} onHold={(on) => moveRef.current(-1, on)} onNudge={() => nudge(-1)}>
            ◀
          </PadButton>
          <PadButton label={sw.touch.right} onHold={(on) => moveRef.current(1, on)} onNudge={() => nudge(1)}>
            ▶
          </PadButton>
        </div>
        <PadButton label={sw.touch.jump} onHold={(on) => on && jumpRef.current()} onNudge={() => jumpRef.current()}>
          ▲
        </PadButton>
      </div>
    </div>
  );
}

/** Botón de la cruceta: se mantiene pulsado con el dedo; con teclado (Enter) da un toque. */
function PadButton({ label, onHold, onNudge, children }: { label: string; onHold: (on: boolean) => void; onNudge: () => void; children: ReactNode }) {
  const off = () => onHold(false);
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => {
        try {
          e.currentTarget.setPointerCapture(e.pointerId); // sigue pulsado aunque el dedo se deslice
        } catch {}
        onHold(true);
      }}
      onPointerUp={off}
      onPointerCancel={off}
      onLostPointerCapture={off}
      onClick={(e: MouseEvent) => e.detail === 0 && onNudge()}
      onContextMenu={(e) => e.preventDefault()}
      className="pointer-events-auto flex size-12 cursor-pointer touch-none items-center justify-center border-[3px] border-cream font-pixel text-sm text-cream select-none [-webkit-touch-callout:none] active:translate-y-[2px] active:bg-[rgba(7,13,31,.8)]"
      style={{ background: "rgba(7,13,31,.5)", boxShadow: "3px 3px 0 rgba(0,0,0,.6)" }}
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}

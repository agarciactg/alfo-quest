"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import type { Content } from "@/i18n/es";
import { canUseGameKey } from "@/lib/keyboard";
import { starField } from "@/lib/scenery";

// NIVEL 01 · THE CREATOR — habitación gamer (referencia: sección #nivel-01).
// Interacciones: `git commit` → FIRST COMMIT; diálogo de 4 pasos.

const WINDOW_STARS = starField(101, 14, 62);
const SHELF_BOOKS = [
  [12, 38, "#e8412c"],
  [10, 32, "#1f6fe0"],
  [14, 40, "#3cbf4a"],
  [10, 30, "#ffd23f"],
  [12, 36, "#ff3d8b"],
  [12, 34, "#3fd0ff"],
] as const;

/** Código del monitor como tramos de texto con color (para escribirlo letra a letra). */
type Token = { t: string; c?: string };
function buildTokens({ keyword, variable, fields }: Content["creatorWorld"]["code"]): Token[] {
  const out: Token[] = [{ t: keyword, c: "text-pink" }, { t: ` ${variable} = {\n` }];
  for (const f of fields) {
    out.push({ t: `  ${f.key}: ` });
    if (typeof f.value === "string") out.push({ t: `"${f.value}"`, c: "text-gold" });
    else {
      out.push({ t: "[" });
      f.value.forEach((v, i) => {
        if (i > 0) out.push({ t: ", " });
        out.push({ t: `"${v}"`, c: "text-gold" });
      });
      out.push({ t: "]" });
    }
    out.push({ t: ",\n" });
  }
  out.push({ t: "};" });
  return out;
}

interface CodeScreenProps {
  tokens: Token[];
  codeLen: number;
  typed: number;
  onTap: () => void;
}

/** Los primeros `n` caracteres del código, conservando el color de cada tramo. */
function visibleTokens(tokens: Token[], n: number): Token[] {
  const out: Token[] = [];
  let left = n;
  for (const tk of tokens) {
    if (left <= 0) break;
    out.push({ t: tk.t.slice(0, left), c: tk.c });
    left -= tk.t.length;
  }
  return out;
}

function CodeScreen({ tokens, codeLen, typed, onTap }: CodeScreenProps) {
  const ty = useContent().creatorWorld.typing;
  const parts = visibleTokens(tokens, typed);
  const pct = Math.round((typed / codeLen) * 100);
  return (
    <button
      type="button"
      onClick={onTap}
      className="code-sm relative box-border flex h-[168px] max-w-[300px] flex-[1_1_0] cursor-text flex-col items-start justify-start overflow-hidden px-3 py-2.5 text-left font-mono text-xs leading-[1.55] whitespace-pre text-sky"
      style={{ background: "#070d1f", border: "8px solid #1b1b22", boxShadow: "0 0 22px rgba(63,208,255,.35)" }}
    >
      {/* Nombre accesible como texto oculto (no aria-label): el código visible es decorativo. */}
      <span className="sr-only">{`${ty.screenLabel} (${pct} %)`}</span>
      <span aria-hidden="true" className="block w-full">
        {parts.map((tk, i) => (
          <span key={i} className={tk.c}>
            {tk.t}
          </span>
        ))}
        <span className="inline-block h-3.5 w-2 align-middle" style={{ background: "#3fd0ff", animation: "blink 1s steps(1) infinite" }} />
      </span>
      {typed === 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center p-3 text-center font-pixel text-[9px] leading-[1.8] whitespace-normal text-gold"
        >
          <span className="hidden pointer-fine:inline">{ty.hintKeys}</span>
          <span className="pointer-fine:hidden">{ty.hintTap}</span>
        </span>
      )}
    </button>
  );
}

export function World01Creator() {
  const g = useGame();
  const { worlds, creatorWorld } = useContent();
  const world = worlds[1];
  const ty = creatorWorld.typing;
  /** Código del monitor (en el idioma de la página) y su longitud total. */
  const tokens = useMemo(() => buildTokens(creatorWorld.code), [creatorWorld.code]);
  const CODE_LEN = useMemo(() => tokens.reduce((n, tk) => n + tk.t.length, 0), [tokens]);
  const root = useRef<HTMLElement>(null);
  const [dlg, setDlg] = useState(0);
  const [typedRaw, setTyped] = useState(0);
  const [flash, setFlash] = useState(0);
  const committed = g.hasBadge("commit");
  const lastStep = creatorWorld.dialog.length - 1;
  // Si el commit ya se hizo (logro guardado), el código aparece completo.
  const typed = committed ? CODE_LEN : typedRaw;
  const codeDone = typed >= CODE_LEN;

  const sfxRef = useRef(g.sfx);
  const typedRef = useRef(typed);
  useEffect(() => {
    sfxRef.current = g.sfx;
    typedRef.current = typed;
  }, [g.sfx, typed]);

  const type = useCallback((chars: number) => {
    const cur = typedRef.current;
    if (cur >= CODE_LEN) return;
    const next = Math.min(CODE_LEN, cur + chars);
    typedRef.current = next;
    setTyped(next);
    sfxRef.current(next >= CODE_LEN ? "coin" : "step");
  }, [CODE_LEN]);

  // Teclado: cualquier letra o número escribe código con el mundo 01 a la vista.
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const charsPerKey = ty.charsPerKey;
    let active = false;
    const io = new IntersectionObserver(([e]) => (active = e.intersectionRatio >= 0.3), { threshold: [0, 0.3, 0.6] });
    io.observe(section);
    const down = (e: KeyboardEvent) => {
      if (!active || e.repeat || e.key.length !== 1 || e.key === " " || !canUseGameKey(e)) return;
      type(charsPerKey);
    };
    window.addEventListener("keydown", down);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", down);
    };
  }, [type, ty.charsPerKey]);

  const commit = () => {
    g.unlock("commit");
    setFlash((f) => f + 1);
  };

  const nextDlg = () => {
    setDlg((d) => (d + 1) % creatorWorld.dialog.length);
    g.sfx("step");
  };

  return (
    <section
      ref={root}
      id={world.anchor}
      data-world={world.index}
      className="world-section relative px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-9">
        <div className="flex flex-col gap-3">
          <WorldHeader world={world} />
          <p className="m-0 hidden items-center gap-2.5 font-pixel text-[9px] text-sky pointer-fine:flex">
            <span>{ty.controlsLabel}</span>
            <span className="border-[3px] border-black bg-cream px-2 py-1.5 text-ink">{ty.controlsHint}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-stretch gap-7">
          {/* Habitación */}
          <div
            className="relative h-[460px] min-w-0 flex-[999_1_600px] overflow-hidden border-4 border-black"
            style={{ background: "linear-gradient(#2a356c 0 70%, #3a2a24 70% 100%)", boxShadow: "8px 8px 0 #000" }}
          >
            {/* Ventana nocturna */}
            <div
              aria-hidden="true"
              className="absolute top-[30px] left-[4%] h-[150px] w-[30%] overflow-hidden"
              style={{ background: "#0a1238", border: "8px solid #4b3a30" }}
            >
              {WINDOW_STARS.map((s, i) => (
                <span
                  key={i}
                  className="absolute"
                  style={{ left: s.left, top: s.top, width: s.size, height: s.size, background: s.color, animation: s.animation }}
                />
              ))}
              <div
                className="absolute inset-x-0 bottom-0 h-[60px]"
                style={{ background: "repeating-linear-gradient(90deg, #121a44 0 22px, #0d1436 22px 30px, #18215a 30px 48px)" }}
              />
              <div
                className="absolute bottom-3 left-[10%] h-[30px] w-[80%] opacity-80"
                style={{ background: "repeating-linear-gradient(90deg, transparent 0 10px, #ffd23f 10px 14px, transparent 14px 26px)" }}
              />
            </div>

            {/* Repisa */}
            <div aria-hidden="true" className="absolute top-7 right-[5%] flex w-[26%] flex-col">
              <div className="flex h-11 items-end gap-[3px] px-2">
                {SHELF_BOOKS.map(([w, h, c], i) => (
                  <span key={i} style={{ width: w, height: h, background: c }} />
                ))}
              </div>
              <div className="h-2.5" style={{ background: "#6b4329", borderBottom: "4px solid #3a2414" }} />
              <div className="flex h-[46px] items-end justify-between gap-1.5 px-2">
                <span className="h-[22px] w-10" style={{ background: "#2c3350", border: "3px solid #15100c", borderRadius: 10 }} />
                <span style={{ animation: "spin 1.4s steps(4) infinite" }}>
                  <Sprite name="coin" scale={3} />
                </span>
                <span className="h-[34px] w-[18px]" style={{ background: "#3cbf4a", border: "3px solid #1f6b2a" }} />
              </div>
              <div className="h-2.5" style={{ background: "#6b4329", borderBottom: "4px solid #3a2414" }} />
            </div>

            {/* Cartel LEVEL UP */}
            <div
              key={flash}
              aria-hidden="true"
              className="absolute top-9 left-[40%] flex h-24 w-[15%] min-w-20 items-center justify-center text-center font-pixel text-[10px] leading-[1.8]"
              style={{
                background: flash ? "#ffd23f" : "#0e1530",
                color: flash ? "#070d1f" : "#ffd23f",
                border: "6px solid #ffd23f",
                animation: flash ? "pop .4s steps(4)" : undefined,
              }}
            >
              {creatorWorld.signLines[0]}
              <br />
              {creatorWorld.signLines[1]}
            </div>

            {/* Monitores */}
            <div className="absolute inset-x-[6%] bottom-24 flex items-end justify-center gap-3.5">
              <CodeScreen tokens={tokens} codeLen={CODE_LEN} typed={typed} onTap={() => type(ty.charsPerTap)} />
              <div
                className="box-border flex h-[140px] max-w-[240px] flex-[1_1_0] flex-col justify-between gap-2 p-2.5"
                style={{ background: "#070d1f", border: "8px solid #1b1b22" }}
              >
                <span className="font-mono text-xs text-green" aria-live="polite">
                  {committed ? (
                    <>
                      {creatorWorld.commitTerminal[0]}
                      <br />
                      {creatorWorld.commitTerminal[1]}
                    </>
                  ) : codeDone ? (
                    <>
                      {creatorWorld.terminal[0]}
                      <br />
                      {creatorWorld.terminal[1]}
                    </>
                  ) : (
                    ty.terminalBusy
                  )}
                </span>
                <PixelButton
                  tone="green"
                  size="xs"
                  shadow="none"
                  onClick={commit}
                  aria-pressed={committed}
                  className="relative z-[3] px-1.5"
                  style={codeDone && !committed ? { animation: "bob .8s steps(2) infinite" } : undefined}
                >
                  {committed ? creatorWorld.commitDoneLabel : creatorWorld.commitLabel}
                </PixelButton>
              </div>
            </div>

            {/* Escritorio, teclado, libros y café */}
            <div
              aria-hidden="true"
              className="absolute inset-x-[3%] bottom-[72px] h-6"
              style={{ background: "#8a5a34", border: "4px solid #3a2414", boxShadow: "0 6px 0 #3a2414" }}
            />
            <div
              aria-hidden="true"
              className="absolute bottom-24 left-[30%] h-3 w-[22%] border-[3px] border-black"
              style={{ background: "repeating-linear-gradient(90deg, #1b1b22 0 8px, #3fd0ff 8px 9px, #1b1b22 9px 17px)" }}
            />
            <div aria-hidden="true" className="absolute bottom-24 left-[9%] flex items-end gap-1.5">
              <span className="h-2.5 w-[30px] border-2 border-black" style={{ background: "#e8412c" }} />
            </div>
            <div aria-hidden="true" className="absolute bottom-[106px] left-[9%] flex flex-col">
              <span className="h-2.5 w-[34px] border-2 border-black" style={{ background: "#1f6fe0" }} />
              <span className="h-2.5 w-7 border-2 border-black" style={{ background: "#ffd23f" }} />
            </div>
            <div aria-hidden="true" className="absolute right-[12%] bottom-24 h-[30px] w-[26px] border-[3px] border-black bg-cream">
              <span className="absolute -top-[22px] left-1 h-3 w-1" style={{ background: "rgba(255,255,255,.7)", animation: "steam 1.6s steps(5) infinite" }} />
              <span
                className="absolute -top-[22px] left-[13px] h-3 w-1"
                style={{ background: "rgba(255,255,255,.7)", animation: "steam 1.6s steps(5) .7s infinite" }}
              />
              <span className="absolute top-1.5 -right-2.5 h-3 w-2 border-[3px] border-l-0 border-black" />
            </div>

            {/* Silla y Andrés de espaldas */}
            <div
              aria-hidden="true"
              className="sit-sm absolute bottom-6 left-[calc(50%-60px)] box-border h-28 w-[120px] border-4 border-black"
              style={{ background: "#e8412c" }}
            />
            <div className="sit-sm absolute bottom-9 left-[calc(50%-48px)]">
              <Sprite name="back" scale={6} alt={creatorWorld.codingAlt} />
            </div>
            <div aria-hidden="true" className="absolute bottom-0 left-[calc(50%-70px)] h-10 w-[140px] border-4 border-black" style={{ background: "#b8322a" }} />
          </div>

          {/* Ficha + diálogo */}
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-[22px]">
            <PixelPanel className="flex flex-col gap-3 p-5">
              <p className="m-0 font-pixel text-[11px] text-gold">{creatorWorld.playerCardTitle}</p>
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-2 text-[15px] leading-[1.4]">
                {creatorWorld.playerCard.map((row) => (
                  <div key={row.term} className="contents">
                    <dt className="pt-1 font-pixel text-[9px] text-sky">{row.term}</dt>
                    <dd className="m-0">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </PixelPanel>

            <PixelPanel tone="cream" className="flex items-start gap-3.5 p-4">
              <div aria-hidden="true" className="shrink-0 border-[3px] border-black p-1" style={{ background: "#2a356c" }}>
                <Sprite name="dev" scale={3} />
              </div>
              <div className="flex min-w-0 flex-[1_1_0] flex-col gap-2.5">
                <p className="m-0 font-pixel text-[10px]" style={{ color: "#b8322a" }}>
                  {creatorWorld.speaker}
                </p>
                <p className="m-0 min-h-[4.5em] text-base leading-[1.5]" aria-live="polite">
                  {creatorWorld.dialog[dlg]}
                </p>
                <PixelButton tone="dark" size="xs" shadow="none" onClick={nextDlg} className="self-end" fg="#ffd23f">
                  {dlg < lastStep ? creatorWorld.dialogNext : creatorWorld.dialogRepeat}
                </PixelButton>
              </div>
            </PixelPanel>
          </div>
        </div>
      </div>
    </section>
  );
}

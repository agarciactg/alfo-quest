"use client";

import { useState } from "react";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { creatorWorld, worlds } from "@/data/worlds";
import { starField } from "@/lib/scenery";

// NIVEL 01 · THE CREATOR — habitación gamer (referencia: sección #nivel-01).
// Interacciones: `git commit` → FIRST COMMIT; diálogo de 4 pasos.

const world = worlds[1];
const WINDOW_STARS = starField(101, 14, 62);
const SHELF_BOOKS = [
  [12, 38, "#e8412c"],
  [10, 32, "#1f6fe0"],
  [14, 40, "#3cbf4a"],
  [10, 30, "#ffd23f"],
  [12, 36, "#ff3d8b"],
  [12, 34, "#3fd0ff"],
] as const;

function CodeScreen() {
  const { keyword, variable, fields } = creatorWorld.code;
  const str = (v: string) => <span className="text-gold">&quot;{v}&quot;</span>;
  return (
    <div
      className="code-sm box-border h-[168px] max-w-[300px] flex-[1_1_0] overflow-hidden px-3 py-2.5 font-mono text-xs leading-[1.55] whitespace-pre text-sky"
      style={{ background: "#070d1f", border: "8px solid #1b1b22", boxShadow: "0 0 22px rgba(63,208,255,.35)" }}
    >
      <span className="text-pink">{keyword}</span> {variable} = {"{\n"}
      {fields.map((f) => (
        <span key={f.key}>
          {"  "}
          {f.key}:{" "}
          {typeof f.value === "string" ? (
            str(f.value)
          ) : (
            <>
              [
              {f.value.map((v, i) => (
                <span key={v}>
                  {i > 0 && ", "}
                  {str(v)}
                </span>
              ))}
              ]
            </>
          )}
          {",\n"}
        </span>
      ))}
      {"};"}
      <span
        aria-hidden="true"
        className="inline-block h-3.5 w-2 align-middle"
        style={{ background: "#3fd0ff", animation: "blink 1s steps(1) infinite" }}
      />
    </div>
  );
}

export function World01Creator() {
  const g = useGame();
  const [dlg, setDlg] = useState(0);
  const committed = g.hasBadge("commit");
  const lastStep = creatorWorld.dialog.length - 1;

  const nextDlg = () => {
    setDlg((d) => (d + 1) % creatorWorld.dialog.length);
    g.sfx("step");
  };

  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-9">
        <WorldHeader world={world} />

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
              aria-hidden="true"
              className="absolute top-9 left-[40%] flex h-24 w-[15%] min-w-20 items-center justify-center text-center font-pixel text-[10px] leading-[1.8] text-gold"
              style={{ background: "#0e1530", border: "6px solid #ffd23f" }}
            >
              {creatorWorld.signLines[0]}
              <br />
              {creatorWorld.signLines[1]}
            </div>

            {/* Monitores */}
            <div className="absolute inset-x-[6%] bottom-24 flex items-end justify-center gap-3.5">
              <CodeScreen />
              <div
                className="box-border flex h-[140px] max-w-[240px] flex-[1_1_0] flex-col justify-between gap-2 p-2.5"
                style={{ background: "#070d1f", border: "8px solid #1b1b22" }}
              >
                <span className="font-mono text-xs text-green">
                  {creatorWorld.terminal[0]}
                  <br />
                  {creatorWorld.terminal[1]}
                </span>
                <PixelButton
                  tone="green"
                  size="xs"
                  shadow="none"
                  onClick={() => g.unlock("commit")}
                  aria-pressed={committed}
                  className="relative z-[3] px-1.5"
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

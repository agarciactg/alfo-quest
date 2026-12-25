"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { PixelButton } from "@/components/ui/PixelButton";
import { Sprite } from "@/components/ui/Sprite";
import { WorldHeader } from "@/components/ui/WorldHeader";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import type { Project } from "@/data/projects";

// NIVEL 07 · MY PROJECTS — selección de misiones (referencia: sección #nivel-07).
// Abrir una misión muestra su detalle y desbloquea PROJECT BUILDER.
//
// Mejora sobre la referencia: al abrir una misión el foco pasa a su título (en
// móvil el detalle queda debajo de las 4 tarjetas y si no, no se vería) y al
// cerrarla vuelve a la tarjeta.


export function World07Projects() {
  const { worlds, projects, projectsUi } = useContent();
  const world = worlds[7];
  const g = useGame();
  const [openId, setOpenId] = useState<Project["id"] | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<Partial<Record<Project["id"], HTMLButtonElement | null>>>({});
  const lastOpened = useRef<Project["id"] | null>(null);
  const focusTarget = useRef<"detail" | "card" | null>(null);

  const open = (id: Project["id"]) => {
    setOpenId(id);
    lastOpened.current = id;
    focusTarget.current = "detail";
    g.sfx("coin");
    g.unlock("builder");
  };
  const close = () => {
    setOpenId(null);
    focusTarget.current = "card";
    g.sfx("click");
  };

  useEffect(() => {
    if (focusTarget.current === "detail") titleRef.current?.focus();
    else if (focusTarget.current === "card" && lastOpened.current) cardRefs.current[lastOpened.current]?.focus();
    focusTarget.current = null;
  }, [openId]);

  const project = projects.find((p) => p.id === openId);

  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-[30px]">
        <WorldHeader world={world} introColor="#cfe8d6" className="[&>p:last-child]:max-w-[700px]" />

        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))" }}>
          {projects.map((p) => {
            const sel = p.id === openId;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  cardRefs.current[p.id] = el;
                }}
                type="button"
                onClick={() => open(p.id)}
                aria-pressed={sel}
                className="pixel-btn flex cursor-pointer flex-col gap-3 border-4 bg-panel p-5 text-left font-pixel text-[10px] text-cream"
                style={{ borderColor: sel ? "#ffd23f" : "#3cbf4a", "--btn-shadow": "6px 6px 0 #000" } as CSSProperties}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="text-green">{p.mission}</span>
                  <span className="px-1.5 py-1 text-[8px] text-ink" style={{ background: p.tagColor }}>
                    {p.tag}
                  </span>
                </span>
                <span className="font-title text-[32px] leading-none font-bold">{p.name}</span>
                <span className="font-body text-[15px] leading-[1.45] text-muted">{p.summary}</span>
                <span className="font-body text-[13px] text-sky">{p.stackShort}</span>
                <span className="text-gold">{projectsUi.openLabel}</span>
              </button>
            );
          })}

          <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 border-4 border-dashed border-[#3a4a66] bg-[#0a1018] p-5 text-center">
            <Sprite name="chest" scale={4} />
            <p className="m-0 font-pixel text-[10px] leading-[1.8] text-off">
              {projectsUi.locked[0]}
              <br />
              {projectsUi.locked[1]}
            </p>
          </div>
        </div>

        {project && (
          <article
            key={project.id}
            aria-labelledby={`mision-${project.id}`}
            className="border-4 border-black bg-cream text-ink"
            style={{ boxShadow: "8px 8px 0 #000", animation: "pop .3s steps(3)" }}
          >
            <header className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-black bg-ink px-[18px] py-3.5 text-cream">
              <span className="font-pixel text-[11px]" style={{ color: project.statusColor }}>
                {`${project.mission} · ${project.status}`}
              </span>
              <PixelButton tone="red" size="xs" shadow="none" onClick={close}>
                {projectsUi.closeLabel}
              </PixelButton>
            </header>

            <div className="flex flex-wrap gap-[26px] p-[22px]">
              <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
                <h3
                  ref={titleRef}
                  id={`mision-${project.id}`}
                  tabIndex={-1}
                  className="m-0 font-title text-[40px] leading-none font-bold"
                  style={{ scrollMarginTop: "calc(var(--hud-h, 72px) + 16px)" }}
                >
                  {project.name}
                </h3>
                <p className="m-0 text-[17px] leading-[1.55]">{project.description}</p>

                <Gallery project={project} />

                <div className="flex flex-wrap gap-2.5">
                  {project.repos.map((r) => (
                    <PixelButton key={r.href} href={r.href} tone={r.tone === "primary" ? "green" : "dark"} size="xs" shadow="md">
                      {r.label}
                    </PixelButton>
                  ))}
                </div>
              </div>

              <dl className="m-0 flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 text-base leading-normal">
                {project.details.map((d) => (
                  <div key={d.term}>
                    <dt className="mb-1 font-pixel text-[9px] text-[#1f4fa8]">{d.term}</dt>
                    <dd className="m-0">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

/** Galería de capturas de una misión: ◀ ▶, miniaturas y flechas del teclado. */
function Gallery({ project }: { project: Project }) {
  const { projectsUi, common } = useContent();
  const g = useGame();
  const [index, setIndex] = useState(0);
  const shots = project.screenshots;

  if (shots.length === 0) {
    return (
      <div
        role="img"
        aria-label={`${project.screenshotPlaceholder}: ${projectsUi.screenshotPending.toLowerCase()}`}
        className="flex aspect-video w-full items-center justify-center border-[3px] border-black bg-[#d8d2c2] p-3 text-center font-pixel text-[10px] text-[#4a4a54]"
      >
        {projectsUi.screenshotPending}
      </div>
    );
  }

  const shot = shots[index];
  const many = shots.length > 1;
  const go = (i: number) => {
    const n = (i + shots.length) % shots.length;
    if (n === index) return;
    setIndex(n);
    g.sfx("step");
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!many) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div className="flex flex-col gap-2.5" onKeyDown={onKeyDown}>
      <div className="relative">
        <a href={shot.src} target="_blank" rel="noopener noreferrer" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
            className="block aspect-video w-full border-[3px] border-black bg-[#d8d2c2] object-cover object-top"
            style={{ animation: "pop .25s steps(3)" }}
          />
          <span className="sr-only">{common.newTabNote}</span>
        </a>
        {many && (
          <>
            <PixelButton
              tone="dark"
              size="xs"
              shadow="sm"
              onClick={() => go(index - 1)}
              aria-label={projectsUi.galleryPrevAria}
              className="absolute top-1/2 left-2 min-w-11 -translate-y-1/2"
            >
              {projectsUi.galleryPrev}
            </PixelButton>
            <PixelButton
              tone="dark"
              size="xs"
              shadow="sm"
              onClick={() => go(index + 1)}
              aria-label={projectsUi.galleryNextAria}
              className="absolute top-1/2 right-2 min-w-11 -translate-y-1/2"
            >
              {projectsUi.galleryNext}
            </PixelButton>
            <span
              aria-live="polite"
              className="absolute right-2 bottom-2 border-2 border-black bg-ink px-1.5 py-1 font-pixel text-[8px] text-gold"
            >
              {`${index + 1}/${shots.length}`}
            </span>
          </>
        )}
      </div>
      {many && (
        <div role="group" aria-label={projectsUi.galleryThumbsAria} className="flex gap-2 overflow-x-auto pb-1">
          {shots.map((sh, i) => (
            <button
              key={sh.src}
              type="button"
              onClick={() => go(i)}
              aria-pressed={i === index}
              aria-label={`${i + 1}/${shots.length}: ${sh.alt}`}
              className="shrink-0 cursor-pointer border-[3px] bg-transparent p-0"
              style={{ borderColor: i === index ? "#ffd23f" : "#000", opacity: i === index ? 1 : 0.7 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sh.src} alt="" width={80} height={41} loading="lazy" decoding="async" className="block h-[41px] w-20 object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

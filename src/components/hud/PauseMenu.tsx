"use client";

import { PixelButton } from "@/components/ui/PixelButton";
import { PixelDialog } from "@/components/ui/PixelDialog";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

// Menú de pausa: todos los mundos + modo reclutador (proyectos, habilidades,
// contacto, CV, GitHub, LinkedIn).

export function PauseMenu() {
  const { profile, pauseMenuUi, worlds, common } = useContent();
  const g = useGame();
  const close = g.closePanel;

  return (
    <PixelDialog
      open={g.panel === "menu"}
      onClose={close}
      label={pauseMenuUi.dialogAria}
      title={pauseMenuUi.title}
      closeLabel={pauseMenuUi.closeLabel}
    >
      <p className="m-0 font-pixel text-[9px] text-sky">{pauseMenuUi.worldsTitle}</p>
      <nav aria-label={pauseMenuUi.worldsAria} className="grid grid-cols-[repeat(auto-fill,minmax(min(220px,100%),1fr))] gap-2">
        {worlds.map((w) => (
          <a
            key={w.num}
            href={`#${w.anchor}`}
            onClick={close}
            aria-current={g.world === w.index ? "location" : undefined}
            className="flex min-h-11 items-center gap-2 border-[3px] p-2.5 text-[15px] text-cream no-underline hover:text-gold"
            style={{ borderColor: g.world === w.index ? "#ffd23f" : "#3a4a7a" }}
          >
            <span className="font-pixel text-[9px] text-gold">{w.num}</span> {w.menuLabel}
          </a>
        ))}
      </nav>

      <p className="m-0 font-pixel text-[9px] text-sky">{common.languageLabel}</p>
      <LanguageSwitcher variant="menu" />

      <p className="m-0 font-pixel text-[9px] text-sky">{pauseMenuUi.recruiterTitle}</p>
      <div className="flex flex-wrap gap-2">
        {pauseMenuUi.recruiterLinks.map((l) => (
          <PixelButton key={l.anchor} href={`#${l.anchor}`} onClick={close} bg={l.color} size="xs" shadow="none">
            {l.label}
          </PixelButton>
        ))}
        <PixelButton href={profile.cv.href} download={profile.cv.fileName} bg={pauseMenuUi.cvColor} size="xs" shadow="none">
          {pauseMenuUi.cvLabel}
        </PixelButton>
        <PixelButton href={profile.contact.github.href} tone="cream" size="xs" shadow="none">
          {profile.contact.github.label}
        </PixelButton>
        <PixelButton href={profile.contact.linkedin.href} tone="cream" size="xs" shadow="none">
          {profile.contact.linkedin.label}
        </PixelButton>
      </div>
    </PixelDialog>
  );
}

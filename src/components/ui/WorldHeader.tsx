import { useContent } from "@/context/ContentContext";
import type { WorldMeta } from "@/data/worlds";

// Cabecera de mundo: "NIVEL 0x", título en Pixelify Sans y párrafo de introducción.

interface WorldHeaderProps {
  world: WorldMeta;
  /** Color del párrafo (cada mundo usa un tono claro propio en la referencia). */
  introColor?: string;
  /** Sombra del título (la referencia usa #000 salvo en el mundo 05). */
  titleShadow?: string;
  className?: string;
}

export function WorldHeader({ world, introColor = "#c9d0ee", titleShadow = "5px 5px 0 #000", className = "" }: WorldHeaderProps) {
  const { common } = useContent();
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <p className="m-0 font-pixel text-[11px]" style={{ color: world.kickerColor }}>
        {`${common.levelPrefix} ${world.num}`}
      </p>
      <h2
        className="m-0 font-title font-bold text-cream"
        style={{ fontSize: "clamp(38px, 6vw, 64px)", lineHeight: 1.1, textShadow: titleShadow }}
      >
        {world.name}
      </h2>
      {world.intro && (
        <p className="m-0 max-w-[680px] text-lg" style={{ color: introColor }}>
          {world.intro}
        </p>
      )}
    </div>
  );
}

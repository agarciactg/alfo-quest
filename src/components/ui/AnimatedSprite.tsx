import type { CSSProperties } from "react";
import { DEFAULT_SPRITE_FPS, SHEETS, sheetSrc, type SheetName, type SpriteScale } from "@/lib/sprites";

// Spritesheet horizontal animado con background-position + steps(n) (solo CSS).
// playing=false → se queda en el frame 0. Con prefers-reduced-motion la regla
// global de globals.css anula la animación y también queda en el frame 0.

interface AnimatedSpriteProps {
  sheet: SheetName;
  scale?: SpriteScale;
  fps?: number;
  playing?: boolean;
  alt?: string;
  className?: string;
  style?: CSSProperties;
}

export function AnimatedSprite({
  sheet,
  scale = 4,
  fps = DEFAULT_SPRITE_FPS,
  playing = true,
  alt,
  className = "",
  style,
}: AnimatedSpriteProps) {
  const { frameW, frameH, frames } = SHEETS[sheet];
  const sheetW = frameW * frames * scale;
  const animated = playing && frames > 1;

  const css = {
    width: frameW * scale,
    height: frameH * scale,
    backgroundImage: `url(${sheetSrc(sheet)})`,
    backgroundSize: `${sheetW}px ${frameH * scale}px`,
    backgroundPosition: "0 0",
    "--sheet-w": `${sheetW}px`,
    "--frames": frames,
    "--sprite-dur": `${frames / fps}s`,
    animation: animated ? undefined : "none",
    ...style,
  } as CSSProperties;

  return (
    <span
      className={`sprite-sheet ${className}`}
      style={css}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
    />
  );
}

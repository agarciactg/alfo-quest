import type { CSSProperties } from "react";
import { SPRITES, spriteSrc, type SpriteName, type SpriteScale } from "@/lib/sprites";

// Sprite PNG estático escalado por un entero con image-rendering: pixelated.
// Sin `alt` es decorativo (aria-hidden). Se usa <img> nativo: con exportación
// estática no hay optimización de imágenes y los PNG pesan unos cientos de bytes.

interface SpriteProps {
  name: SpriteName;
  scale?: SpriteScale;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  /** Carga inmediata para sprites visibles al inicio. */
  eager?: boolean;
}

export function Sprite({ name, scale = 4, alt, className = "", style, eager = false }: SpriteProps) {
  const { w, h } = SPRITES[name];
  const decorative = !alt;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={spriteSrc(name)}
      width={w * scale}
      height={h * scale}
      alt={alt ?? ""}
      aria-hidden={decorative || undefined}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`pixelated block max-w-none select-none ${className}`}
      style={style}
    />
  );
}

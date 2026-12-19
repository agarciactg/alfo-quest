import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";

// Panel pixel: borde sólido de 4 px y sombra dura 6px 6px 0 #000. Sin border-radius.

export type PanelTone = "dark" | "cream" | "gold" | "glass";

const TONES: Record<PanelTone, { bg: string; fg: string; border: string }> = {
  dark: { bg: "#0e1530", fg: "#f7f3e3", border: "#f7f3e3" },
  cream: { bg: "#f7f3e3", fg: "#070d1f", border: "#000" },
  gold: { bg: "#ffd23f", fg: "#070d1f", border: "#000" },
  /** Paneles semitransparentes del mundo 05. */
  glass: { bg: "rgba(7,13,31,.78)", fg: "#f7f3e3", border: "#e6fbff" },
};

interface PixelPanelProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  tone?: PanelTone;
  /** Color del borde (p. ej. #ffc400 en las tarjetas del mundo 03). */
  borderColor?: string;
  /** Sombra dura; por defecto 6px 6px 0 #000. */
  shadow?: string;
  children: ReactNode;
}

export function PixelPanel({
  as: Tag = "div",
  tone = "dark",
  borderColor,
  shadow = "6px 6px 0 #000",
  className = "",
  style,
  children,
  ...rest
}: PixelPanelProps) {
  const t = TONES[tone];
  const css: CSSProperties = {
    background: t.bg,
    color: t.fg,
    border: `4px solid ${borderColor ?? t.border}`,
    boxShadow: shadow,
    ...style,
  };
  return (
    <Tag {...rest} className={`min-w-0 ${className}`} style={css}>
      {children}
    </Tag>
  );
}

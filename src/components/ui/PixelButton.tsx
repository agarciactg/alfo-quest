import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { useContent } from "@/context/ContentContext";
import { isExternal, linkProps } from "@/lib/links";

// Botón pixel: Press Start 2P, borde negro, sombra dura; en :active se mueve 3 px
// y pierde la sombra (.pixel-btn en globals.css). Alto mínimo táctil de 44 px.
// Con `href` se renderiza como <a> (los externos se abren en una pestaña nueva); si no, como <button>.

export type PixelTone =
  | "gold"
  | "red"
  | "green"
  | "cream"
  | "cyan"
  | "orange"
  | "moto"
  | "off"
  | "dark"
  | "outline"
  | "outlineGold";

export type PixelSize = "xs" | "sm" | "md" | "lg" | "xl";
export type PixelShadow = "none" | "sm" | "md" | "lg";

const TONES: Record<PixelTone, { bg: string; fg: string; border: string }> = {
  gold: { bg: "#ffd23f", fg: "#070d1f", border: "#000" },
  red: { bg: "#e8412c", fg: "#fff", border: "#000" },
  green: { bg: "#3cbf4a", fg: "#070d1f", border: "#000" },
  cream: { bg: "#f7f3e3", fg: "#070d1f", border: "#000" },
  cyan: { bg: "#3fd0ff", fg: "#070d1f", border: "#000" },
  orange: { bg: "#ff8a4c", fg: "#070d1f", border: "#000" },
  moto: { bg: "#ffc400", fg: "#070d1f", border: "#000" },
  off: { bg: "#8a96b8", fg: "#070d1f", border: "#000" },
  dark: { bg: "#070d1f", fg: "#f7f3e3", border: "#000" },
  outline: { bg: "#0e1530", fg: "#f7f3e3", border: "#f7f3e3" },
  outlineGold: { bg: "#0e1530", fg: "#ffd23f", border: "#ffd23f" },
};

const SIZES: Record<PixelSize, string> = {
  xs: "text-[9px] px-2.5 py-2 border-[3px]",
  sm: "text-[10px] px-3 py-2 border-[3px]",
  md: "text-[11px] px-4 py-3 border-4",
  lg: "text-[13px] px-5 py-4 border-4",
  xl: "text-base px-[26px] py-[18px] border-4",
};

const SHADOWS: Record<PixelShadow, string> = {
  none: "none",
  sm: "3px 3px 0 #000",
  md: "4px 4px 0 #000",
  lg: "6px 6px 0 #000",
};

interface CommonProps {
  tone?: PixelTone;
  size?: PixelSize;
  shadow?: PixelShadow;
  /** Colores personalizados (p. ej. chips de color del menú de pausa). */
  bg?: string;
  fg?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

type AsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };
type AsLink = CommonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string };

export type PixelButtonProps = AsButton | AsLink;

export function PixelButton(props: PixelButtonProps) {
  const { tone = "gold", size = "sm", shadow = "sm", bg, fg, className = "", style, children, ...rest } = props;
  const t = TONES[tone];
  const { common } = useContent();
  const cls = `pixel-btn inline-flex min-h-11 items-center justify-center gap-2 leading-[1.5] ${SIZES[size]} ${className}`;
  const css = {
    background: bg ?? t.bg,
    color: fg ?? t.fg,
    borderColor: t.border,
    borderStyle: "solid",
    "--btn-shadow": SHADOWS[shadow],
    ...style,
  } as CSSProperties;

  if (typeof rest.href === "string") {
    const anchorProps = rest as Omit<AsLink, keyof CommonProps>;
    const external = isExternal(rest.href);
    return (
      <a {...linkProps(rest.href)} {...anchorProps} className={cls} style={css}>
        {children}
        {external && <span className="sr-only">{common.newTabNote}</span>}
      </a>
    );
  }
  const { type = "button", ...buttonProps } = rest as Omit<AsButton, keyof CommonProps>;
  return (
    <button {...buttonProps} type={type} className={cls} style={css}>
      {children}
    </button>
  );
}

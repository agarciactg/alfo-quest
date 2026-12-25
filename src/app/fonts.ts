import { Pixelify_Sans, Press_Start_2P, Space_Grotesk } from "next/font/google";

// Fuentes del sitio, compartidas por las páginas del juego, la 404 y la de sin conexión.
// Press Start 2P: HUD, etiquetas y botones · Pixelify Sans: títulos de mundo ·
// Space Grotesk: texto de lectura.
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixelify",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

/** Clases con las variables CSS de las tres fuentes (van en <html>). */
export const FONT_VARS = `${pressStart.variable} ${pixelify.variable} ${spaceGrotesk.variable}`;

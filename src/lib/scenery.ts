// Generadores deterministas de decorado (estrellas que parpadean, etc.).
// Semilla fija → el HTML del servidor y el del cliente coinciden.

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Star {
  left: string;
  top: string;
  size: number;
  color: string;
  animation: string;
}

const STAR_COLORS = ["#ffffff", "#fff1a8", "#9fd8ff"] as const;
const STAR_SIZES = [3, 4, 6] as const;

/**
 * Campo de estrellas como en la referencia: tamaños 3/4/6 px, blanco, crema
 * o celeste, `twinkle` con steps(2), duración 1,2–3,4 s y retardo 0–3 s.
 */
export function starField(seed: number, count: number, maxTopPct = 100): Star[] {
  const r = mulberry32(seed);
  const round1 = (n: number) => Math.round(n * 10) / 10;
  return Array.from({ length: count }, () => {
    const left = round1(r() * 98);
    const top = round1(r() * maxTopPct);
    const size = STAR_SIZES[Math.floor(r() * STAR_SIZES.length)];
    const color = STAR_COLORS[Math.floor(r() * STAR_COLORS.length)];
    const dur = round1(1.2 + r() * 2.2);
    const delay = round1(r() * 3);
    return { left: `${left}%`, top: `${top}%`, size, color, animation: `twinkle ${dur}s steps(2) ${delay}s infinite` };
  });
}

export interface ConfettiPiece {
  left: string;
  color: string;
  animation: string;
}

const CONFETTI_COLORS = ["#e8412c", "#1f6fe0", "#ff3d8b", "#ffffff", "#3cbf4a", "#ffd23f"] as const;

/** Confeti de la meta (referencia: 8×8 px, `fall` lineal 1,7–3 s, retardo 0–1,2 s). */
export function confetti(seed: number, count: number): ConfettiPiece[] {
  const r = mulberry32(seed);
  const round1 = (n: number) => Math.round(n * 10) / 10;
  return Array.from({ length: count }, () => {
    const left = round1(3 + r() * 95);
    const color = CONFETTI_COLORS[Math.floor(r() * CONFETTI_COLORS.length)];
    const dur = round1(1.7 + r() * 1.3);
    const delay = round1(r() * 1.2);
    return { left: `${left}%`, color, animation: `fall ${dur}s linear ${delay}s infinite` };
  });
}

/**
 * Colina escalonada (pixel art) para el mundo 00: puntos de un <polygon> en un
 * viewBox `0 0 w h`. El perfil es un seno redondeado a escalones de `step` px.
 */
export function steppedHill(w: number, h: number, step = 8): string {
  const pts: string[] = [`0,${h}`];
  for (let x = 0; x < w; x += step) {
    const y = Math.round((h - h * Math.sin((Math.PI * (x + step / 2)) / w)) / step) * step;
    pts.push(`${x},${y}`, `${x + step},${y}`);
  }
  pts.push(`${w},${h}`);
  return pts.join(" ");
}

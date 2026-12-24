// Registro de sprites PNG (1x) y spritesheets. Dimensiones de
// docs/recursos/sprites.json. Archivos en public/sprites/ y public/sprites/sheets/.

export const SPRITES = {
  dev: { w: 16, h: 24 },
  dev_b: { w: 16, h: 24 },
  dev_jump: { w: 16, h: 24 },
  back: { w: 16, h: 20 },
  pro: { w: 16, h: 24 },
  runner: { w: 16, h: 24 },
  runner_b: { w: 16, h: 24 },
  runner_up: { w: 16, h: 24 },
  swim_front: { w: 16, h: 24 },
  travel: { w: 16, h: 24 },
  travel_b: { w: 16, h: 24 },
  rider: { w: 16, h: 24 },
  swim_a: { w: 32, h: 9 },
  swim_b: { w: 32, h: 9 },
  moto: { w: 46, h: 30 },
  moto_b: { w: 46, h: 30 },
  plane: { w: 42, h: 11 },
  coin: { w: 10, h: 9 },
  chest: { w: 14, h: 10 },
  star: { w: 11, h: 9 },
  star_off: { w: 11, h: 9 },
  medal: { w: 12, h: 12 },
  medal_g: { w: 12, h: 12 },
  fish: { w: 11, h: 6 },
  fish2: { w: 11, h: 6 },
  tower: { w: 22, h: 26 },
  palm: { w: 16, h: 16 },
  suitcase: { w: 12, h: 11 },
  cloud: { w: 20, h: 6 },
  heart: { w: 7, h: 6 },
  alegria: { w: 10, h: 8 },
  enyucado: { w: 10, h: 8 },
  caballito: { w: 10, h: 8 },
  gull: { w: 9, h: 3 },
  cloud_sun: { w: 20, h: 6 },
  palm_sil: { w: 16, h: 16 },
  sun: { w: 28, h: 28 },
  // Originales del proyecto (scripts/gen-tech-logos.py): logos de tecnologías en pixel art.
  logo_python: { w: 16, h: 16 },
  logo_ts: { w: 16, h: 16 },
  logo_fastapi: { w: 16, h: 16 },
  logo_django: { w: 16, h: 16 },
  logo_react: { w: 16, h: 16 },
  logo_data: { w: 16, h: 16 },
  logo_docker: { w: 16, h: 16 },
  logo_auth: { w: 16, h: 16 },
  logo_ia: { w: 16, h: 16 },
} as const;

export type SpriteName = keyof typeof SPRITES;
export type TechLogo = "python" | "ts" | "fastapi" | "django" | "react" | "data" | "docker" | "auth" | "ia";

export const SHEETS = {
  "andres-walk": { frameW: 16, frameH: 24, frames: 2 },
  "andres-run": { frameW: 16, frameH: 24, frames: 2 },
  "andres-ride": { frameW: 46, frameH: 30, frames: 2 },
  "andres-swim": { frameW: 32, frameH: 9, frames: 2 },
  "andres-travel-walk": { frameW: 16, frameH: 24, frames: 2 },
  "andres-jump": { frameW: 16, frameH: 24, frames: 1 },
  "andres-celebrate": { frameW: 16, frameH: 24, frames: 1 },
  "andres-coding": { frameW: 16, frameH: 20, frames: 1 },
  /** Original del proyecto (no está en docs/recursos): el "bug" del mundo 00. */
  "bug-walk": { frameW: 12, frameH: 8, frames: 2 },
  /** Original del proyecto (scripts/gen-dolphin.py): delfín del mundo 05. */
  "dolphin-swim": { frameW: 24, frameH: 12, frames: 2 },
} as const;

export type SheetName = keyof typeof SHEETS;

/** Solo múltiplos enteros (CLAUDE.md §5). */
export type SpriteScale = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 13;

export const spriteSrc = (name: SpriteName) => `/sprites/${name}.png`;
export const sheetSrc = (name: SheetName) => `/sprites/sheets/${name}.png`;

/**
 * Cadencia de la referencia: las clases .fa/.fb alternan cada 0,42 s.
 */
export const DEFAULT_SPRITE_FPS = 1 / 0.42;

/** Sprite de cada tipo de objeto del inventario (mundo 02), según la referencia. */
export const SKILL_KIND_SPRITE = {
  medal: "medal_g",
  star: "star",
  coin: "coin",
  chest: "chest",
} as const satisfies Record<string, SpriteName>;

/** Sprite de una casilla del inventario: el logo de la tecnología o, si no tiene, el objeto del juego. */
export const skillSprite = (s: { kind: keyof typeof SKILL_KIND_SPRITE; logo?: TechLogo }): SpriteName =>
  s.logo ? (`logo_${s.logo}` as const) : SKILL_KIND_SPRITE[s.kind];

// Partida guardada en localStorage: logros, secreto y volumen.
// El sonido NO se guarda: siempre arranca activado y la música suena tras el primer gesto (CLAUDE.md §2).
// Se consume con useSyncExternalStore: el servidor y la hidratación usan
// DEFAULT_SAVE y luego el cliente pasa a lo guardado, sin desajustes.

import type { AchievementId } from "@/data/achievements";

export interface SaveData {
  badges: Partial<Record<AchievementId, true>>;
  secret: boolean;
  vol: number;
}

const KEY = "andres-adventure:save:v1";

export const DEFAULT_SAVE: SaveData = Object.freeze({ badges: {}, secret: false, vol: 60 });

let cache: SaveData | null = null;
const listeners = new Set<() => void>();

function sanitize(raw: unknown): SaveData {
  if (!raw || typeof raw !== "object") return DEFAULT_SAVE;
  const r = raw as Partial<SaveData>;
  const vol = typeof r.vol === "number" && r.vol >= 0 && r.vol <= 100 ? r.vol : DEFAULT_SAVE.vol;
  const badges = r.badges && typeof r.badges === "object" ? r.badges : {};
  return { badges, secret: r.secret === true, vol };
}

function read(): SaveData {
  try {
    const s = window.localStorage.getItem(KEY);
    return s ? sanitize(JSON.parse(s)) : DEFAULT_SAVE;
  } catch {
    return DEFAULT_SAVE;
  }
}

export const saveStore = {
  subscribe(cb: () => void) {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        cache = read();
        cb();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): SaveData {
    if (cache === null) cache = read();
    return cache;
  },
  getServerSnapshot(): SaveData {
    return DEFAULT_SAVE;
  },
  update(patch: (prev: SaveData) => SaveData) {
    cache = patch(saveStore.getSnapshot());
    try {
      window.localStorage.setItem(KEY, JSON.stringify(cache));
    } catch {
      /* modo privado o cuota llena: se mantiene en memoria */
    }
    listeners.forEach((l) => l());
  },
};

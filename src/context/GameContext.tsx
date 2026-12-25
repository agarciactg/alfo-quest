"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useContent } from "@/context/ContentContext";
import { ACHIEVEMENT_TOTAL, type AchievementId } from "@/data/achievements";
import { useSound, type SfxName } from "@/hooks/useSound";
import { saveStore, type SaveData } from "@/lib/saveStore";

// Estado global del juego (logros, mundo actual, sonido, volumen, overlays).
// Lógica tomada de la clase Component de la referencia (unlock, toggleSound,
// toggleMusic, findSecret…).

export type Panel = "menu" | "logros" | null;
export interface Toast {
  title: string;
  name: string;
}

const TOAST_MS = 2800;

export interface GameState {
  /** Mundo visible (0..8); lo actualiza el tracker del HUD. */
  world: number;
  setWorld: (w: number) => void;

  badges: SaveData["badges"];
  badgeCount: number;
  badgeTotal: number;
  hasBadge: (id: AchievementId) => boolean;
  unlock: (id: AchievementId) => void;

  secretFound: boolean;
  findSecret: () => void;

  sound: boolean;
  music: boolean;
  vol: number;
  toggleSound: () => void;
  toggleMusic: () => void;
  setVol: (v: number) => void;
  sfx: (name: SfxName, force?: boolean) => void;

  panel: Panel;
  openPanel: (p: Exclude<Panel, null>) => void;
  closePanel: () => void;

  toast: Toast | null;
}

const GameContext = createContext<GameState | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const { achievements, achievementToastTitle, secret: secretDef } = useContent();
  const save = useSyncExternalStore(saveStore.subscribe, saveStore.getSnapshot, saveStore.getServerSnapshot);

  const [world, setWorld] = useState(0);
  // Sonido y música activados por defecto (decisión de Andrés). Los navegadores
  // bloquean el audio hasta el primer gesto, así que la música arranca entonces.
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(true);
  // Copia síncrona de "quiere música", leída por el listener del primer gesto.
  const wantMusic = useRef(true);
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { sfx, startMusic, stopMusic } = useSound({ enabled: sound, volume: save.vol });

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  // Primer gesto del visitante (clic, toque o tecla): arranca la música si sigue
  // activada. Escucha en window, tras los manejadores de React, para respetar un
  // clic que justo la apaga.
  useEffect(() => {
    const events = ["click", "keydown", "touchend"] as const;
    const onFirstGesture = () => {
      events.forEach((e) => window.removeEventListener(e, onFirstGesture));
      if (wantMusic.current) startMusic();
    };
    events.forEach((e) => window.addEventListener(e, onFirstGesture));
    return () => events.forEach((e) => window.removeEventListener(e, onFirstGesture));
  }, [startMusic]);

  const showToast = useCallback((t: Toast) => {
    setToast(t);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), TOAST_MS);
  }, []);

  const unlock = useCallback(
    (id: AchievementId) => {
      if (saveStore.getSnapshot().badges[id]) return;
      saveStore.update((prev) => ({ ...prev, badges: { ...prev.badges, [id]: true } }));
      showToast({ title: achievementToastTitle, name: achievements.find((a) => a.id === id)?.name ?? id });
      sfx("unlock");
    },
    [sfx, showToast, achievements, achievementToastTitle],
  );

  const findSecret = useCallback(() => {
    if (saveStore.getSnapshot().secret) return;
    saveStore.update((prev) => ({ ...prev, secret: true }));
    showToast({ title: secretDef.toastTitle, name: secretDef.toastName });
    sfx("coin");
  }, [sfx, showToast, secretDef]);

  const toggleSound = useCallback(() => {
    const on = !sound;
    if (!on) {
      stopMusic();
      setMusic(false);
      wantMusic.current = false;
    }
    setSound(on);
    // Confirmación audible al activar (la referencia usa force=true).
    if (on) sfx("coin", true);
  }, [sound, sfx, stopMusic]);

  const toggleMusic = useCallback(() => {
    if (!sound) return; // la música solo existe con el sonido activado
    const on = !music;
    if (on) startMusic();
    else stopMusic();
    setMusic(on);
    wantMusic.current = on;
  }, [sound, music, startMusic, stopMusic]);

  const setVol = useCallback((v: number) => {
    const vol = Math.min(100, Math.max(0, Math.round(v)));
    saveStore.update((prev) => ({ ...prev, vol }));
  }, []);

  const openPanel = useCallback(
    (p: Exclude<Panel, null>) => {
      setPanel(p);
      sfx("click");
    },
    [sfx],
  );
  const closePanel = useCallback(() => setPanel(null), []);

  const value = useMemo<GameState>(() => {
    const badgeCount = Object.keys(save.badges).length;
    return {
      world,
      setWorld,
      badges: save.badges,
      badgeCount,
      badgeTotal: ACHIEVEMENT_TOTAL,
      hasBadge: (id) => !!save.badges[id],
      unlock,
      secretFound: save.secret,
      findSecret,
      sound,
      music,
      vol: save.vol,
      toggleSound,
      toggleMusic,
      setVol,
      sfx,
      panel,
      openPanel,
      closePanel,
      toast,
    };
  }, [world, save, unlock, findSecret, sound, music, toggleSound, toggleMusic, setVol, sfx, panel, openPanel, closePanel, toast]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameState {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame debe usarse dentro de <GameProvider>");
  return ctx;
}

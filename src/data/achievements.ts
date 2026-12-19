// Logros del juego: badgeDefs() de la referencia.

export type AchievementId =
  | "commit"
  | "knowledge"
  | "road"
  | "finish"
  | "water"
  | "world"
  | "builder"
  | "next";

export interface Achievement {
  id: AchievementId;
  name: string;
  text: string;
  /** Mundo donde se desbloquea. */
  world: number;
}

export const achievements: readonly Achievement[] = [
  { id: "commit", name: "FIRST COMMIT", text: "Primeros pasos en programación. Haz commit en el mundo 01.", world: 1 },
  { id: "knowledge", name: "KNOWLEDGE UNLOCKED", text: "Formación académica. Abre el título en el inventario.", world: 2 },
  { id: "road", name: "ROAD EXPLORER", text: "Aventuras en moto. Enciende la moto en el mundo 03.", world: 3 },
  { id: "finish", name: "FINISH LINE", text: "Logros deportivos. Cruza la meta en el mundo 04.", world: 4 },
  { id: "water", name: "WATER EXPLORER", text: "Pasión por nadar. Atrapa el pez dorado del mundo 05.", world: 5 },
  { id: "world", name: "WORLD DISCOVERER", text: "Viajes y exploración. Llega al destino del mundo 06.", world: 6 },
  { id: "builder", name: "PROJECT BUILDER", text: "Proyectos desarrollados. Abre una misión del mundo 07.", world: 7 },
  { id: "next", name: "NEXT LEVEL", text: "Nuevos desafíos. Acepta el siguiente nivel en el mundo 08.", world: 8 },
];

export const ACHIEVEMENT_TOTAL = achievements.length;

export const achievementToastTitle = "¡LOGRO DESBLOQUEADO!";

/** Secreto: la luna de la pantalla de inicio. */
export const secret = {
  toastTitle: "SECRETO ENCONTRADO",
  toastName: "LA LUNA GUARDA UNA MONEDA",
  modalText: "★ SECRETO ENCONTRADO: LA LUNA GUARDA UNA MONEDA EXTRA.",
  triggerLabel: "Luna (¿un secreto?)",
} as const;

export function getAchievement(id: AchievementId): Achievement | undefined {
  return achievements.find((a) => a.id === id);
}

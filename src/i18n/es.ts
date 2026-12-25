// Contenido en español: la fuente. Reúne los módulos de src/data/*.ts en un solo
// paquete; en.ts y pt.ts tienen exactamente la misma forma (tipo `Content`).

import { achievementToastTitle, achievements, secret } from "@/data/achievements";
import { profile, seo } from "@/data/profile";
import { projects, projectsUi } from "@/data/projects";
import { skills } from "@/data/skills";
import { achievementsUi, backToTopUi, hudUi, pauseMenuUi } from "@/data/ui";
import {
  challengerWorld,
  creatorWorld,
  knowledgeWorld,
  nextLevelWorld,
  riderWorld,
  startWorld,
  travelerWorld,
  waterWorld,
  worlds,
} from "@/data/worlds";

export const es = {
  profile,
  seo: {
    ...seo,
    keywords: ["portafolio", "desarrollador full stack", "ingeniero informático"],
  },
  common: {
    /** Nota para lectores de pantalla en los enlaces que abren otra pestaña. */
    newTabNote: " (se abre en una pestaña nueva)",
    /** Prefijo de la etiqueta de cada mundo: "NIVEL 03". */
    levelPrefix: "NIVEL",
    /** Selector de idioma. */
    languageLabel: "IDIOMA",
    languageAria: "Cambiar idioma",
  },
  hudUi,
  pauseMenuUi,
  achievementsUi,
  backToTopUi,
  achievements,
  achievementToastTitle,
  secret,
  worlds,
  startWorld,
  creatorWorld,
  knowledgeWorld,
  skills,
  riderWorld,
  challengerWorld,
  waterWorld,
  travelerWorld,
  projects,
  projectsUi,
  nextLevelWorld,
};

export type Content = typeof es;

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
    /** Enlace para teclado: salta el HUD y va al primer mundo. */
    skipToContent: "Saltar al juego",
  },
  /** Páginas de estado (404 y sin conexión) y aviso de conexión del juego. */
  statusPages: {
    notFound: {
      docTitle: "404 · Nivel no encontrado",
      kicker: "GAME OVER · 404",
      title: "NIVEL NO ENCONTRADO",
      text: "Este mundo no existe (todavía). Vuelve al inicio y sigue la aventura.",
      home: "VOLVER AL INICIO",
      projects: "VER PROYECTOS",
    },
    offline: {
      docTitle: "Sin conexión · ANDRÉS – THE ADVENTURE OF LIFE",
      kicker: "SEÑAL PERDIDA",
      title: "SIN CONEXIÓN",
      text: "Andrés quedó en una isla sin internet. Cuando vuelva la conexión, la aventura continúa sola.",
      retry: "REINTENTAR",
      resume: "JUGAR SIN CONEXIÓN",
      resumeNote: "Ya visitaste el juego: está guardado en este dispositivo.",
      waiting: "Buscando señal…",
    },
    connection: {
      offline: "SIN CONEXIÓN",
      offlineNote: "Puedes seguir jugando",
      online: "CONEXIÓN RECUPERADA",
    },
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

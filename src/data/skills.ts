// Inventario del mundo 02: itemDefs() de la referencia.

import type { TechLogo } from "@/lib/sprites";

export type SkillKind = "medal" | "star" | "coin" | "chest";

export interface Skill {
  id: string;
  /** Etiqueta corta en la casilla del inventario. */
  short: string;
  kind: SkillKind;
  /** Logo de la tecnología en pixel art; sin él se muestra el objeto del juego (`kind`). */
  logo?: TechLogo;
  name: string;
  type: string;
  desc: string;
  /** Logro que se desbloquea al seleccionarlo. */
  unlocks?: "knowledge";
}

export const skills: readonly Skill[] = [
  { id: "diploma", short: "TÍTULO", kind: "medal", name: "Título de Ingeniero Informático", type: "OBJETO LEGENDARIO · FORMACIÓN", desc: "Otorgado por la Corporación Universitaria Autónoma de Nariño (Aunar). La llave que abrió mi camino profesional.", unlocks: "knowledge" },
  { id: "python", short: "PYTHON", kind: "star", logo: "python", name: "Python", type: "LENGUAJE", desc: "Mi lenguaje para el backend: lo uso en las APIs de Vortex, Fisio Elite e InverColombia." },
  { id: "ts", short: "TYPESCRIPT", kind: "star", logo: "ts", name: "TypeScript y JavaScript", type: "LENGUAJES", desc: "Frontends tipados en Vortex (Next.js) y Fisio Elite (React + Vite); JavaScript en InverColombia." },
  { id: "fastapi", short: "FASTAPI", kind: "coin", logo: "fastapi", name: "FastAPI", type: "FRAMEWORK BACKEND", desc: "APIs asíncronas con SQLAlchemy, Pydantic y Alembic. Base de Vortex y Fisio Elite." },
  { id: "django", short: "DJANGO", kind: "coin", logo: "django", name: "Django", type: "FRAMEWORK BACKEND", desc: "Backend de InverColombia, con caché en Redis y autenticación por API Key." },
  { id: "react", short: "REACT", kind: "coin", logo: "react", name: "React y Next.js", type: "FRONTEND", desc: "Interfaces con Next.js, Vite, Ant Design, Material-UI, Tailwind CSS, Zustand y TanStack Query." },
  { id: "data", short: "POSTGRES", kind: "coin", logo: "data", name: "PostgreSQL y Redis", type: "DATOS", desc: "PostgreSQL como base de datos principal; Redis para caché y Pub/Sub en tiempo real." },
  { id: "docker", short: "DOCKER", kind: "coin", logo: "docker", name: "Docker", type: "DEVOPS", desc: "Todos mis proyectos se levantan con Docker y Docker Compose. Pruebas automatizadas con Pytest." },
  { id: "auth", short: "OAUTH", kind: "coin", logo: "auth", name: "Google OAuth 2.0 y JWT", type: "SEGURIDAD", desc: "Inicio de sesión con Google y tokens JWT propios para proteger las APIs." },
  { id: "ia", short: "IA", kind: "star", logo: "ia", name: "Inteligencia artificial", type: "PODER ESPECIAL", desc: "Asistente con Gemini y tool calling en Vortex; desarrollo apoyado en Claude Code y Google AI Studio." },
  { id: "learn", short: "APRENDER", kind: "star", name: "Aprender siempre", type: "HABILIDAD PASIVA", desc: "Me gusta estudiar, investigar y probar cosas nuevas. Cada tecnología es un nivel más." },
  { id: "lock1", short: "COFRE", kind: "chest", name: "Cofre sin abrir", type: "PRÓXIMA HABILIDAD", desc: "Aquí va la próxima tecnología que desbloquee." },
];

export const DEFAULT_SKILL_ID = "diploma";

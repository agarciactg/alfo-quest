// Misiones del mundo 07. Textos literales de la referencia.

export interface ProjectRepo {
  label: string;
  href: string;
  tone: "primary" | "dark";
}

export interface ProjectDetailField {
  term: string;
  value: string;
}

export interface Project {
  id: "vortex" | "fisio" | "inverco";
  mission: string;
  /** Chip de la tarjeta. */
  tag: string;
  tagColor: string;
  /** Texto de la cabecera del detalle, tras "MISIÓN 7-x · ". */
  status: string;
  statusColor: string;
  name: string;
  /** Resumen en la tarjeta de selección. */
  summary: string;
  stackShort: string;
  /** Descripción en el detalle. */
  description: string;
  /** null → recuadro "Captura pendiente". */
  screenshot: { src: string; alt: string } | null;
  screenshotPlaceholder: string;
  repos: ProjectRepo[];
  details: ProjectDetailField[];
}

export const projects: readonly Project[] = [
  {
    id: "vortex",
    mission: "MISIÓN 7-1",
    tag: "FULL STACK + IA",
    tagColor: "#ff3d8b",
    status: "COMPLETADA",
    statusColor: "#3cbf4a",
    name: "Vortex",
    summary: "Plataforma colaborativa de gestión de incidentes con asistente de IA (Orbidi Ticketing System).",
    stackShort: "FastAPI · Next.js · Gemini",
    description:
      "Orbidi Ticketing System: plataforma colaborativa para crear, gestionar y seguir incidentes, con un asistente de IA que entiende lenguaje natural.",
    screenshot: null,
    screenshotPlaceholder: "Captura de Vortex",
    repos: [
      { label: "GITHUB · BACKEND", href: "https://github.com/agarciactg/vortex-back", tone: "primary" },
      { label: "GITHUB · FRONTEND", href: "https://github.com/agarciactg/vortex-front", tone: "dark" },
    ],
    details: [
      { term: "FUNCIONES", value: "Dashboard de tickets · tablero Kanban con arrastrar y soltar · notificaciones en tiempo real por WebSockets · chat con IA (Gemini con tool calling) · login con Google OAuth 2.0 · comentarios y adjuntos." },
      { term: "MI ROL", value: "Desarrollo full stack: API, base de datos, tiempo real, autenticación, asistente de IA, pruebas con Pytest y la interfaz en Next.js." },
      { term: "BACKEND", value: "FastAPI · SQLAlchemy async · PostgreSQL · Alembic · Redis Pub/Sub · JWT · Docker" },
      { term: "FRONTEND", value: "Next.js (App Router) · TypeScript · Ant Design · Tailwind CSS · Zustand · TanStack Query · Axios" },
    ],
  },
  {
    id: "fisio",
    mission: "MISIÓN 7-2",
    tag: "FULL STACK",
    tagColor: "#3fd0ff",
    status: "FULL STACK",
    statusColor: "#3fd0ff",
    name: "Fisio Elite",
    summary: "Sistema de gestión de pacientes, terapeutas, citas y pagos.",
    stackShort: "FastAPI · React · TypeScript",
    description:
      "Sistema para administrar pacientes, terapeutas, citas y pagos, con reservas, calendario y panel de control.",
    screenshot: null,
    screenshotPlaceholder: "Captura de Fisio Elite",
    repos: [
      { label: "GITHUB · BACKEND", href: "https://github.com/agarciactg/fisio-elite-back", tone: "primary" },
      { label: "GITHUB · FRONTEND", href: "https://github.com/agarciactg/fisio-elite-front", tone: "dark" },
    ],
    details: [
      { term: "FUNCIONES", value: "API por módulos: autenticación, pacientes, terapeutas, citas, pagos y dashboard · vistas de reservas, calendario y panel · exportación a PDF y Excel." },
      { term: "MI ROL", value: "Desarrollo full stack: modelo de datos y migraciones, API segura con JWT y la interfaz en React." },
      { term: "BACKEND", value: "FastAPI · SQLAlchemy async · PostgreSQL · Alembic · Pydantic · JWT · Docker" },
      { term: "FRONTEND", value: "React · TypeScript · Vite · Ant Design · Tailwind CSS · React Router · jsPDF · SheetJS" },
    ],
  },
  {
    id: "inverco",
    mission: "MISIÓN 7-3",
    tag: "FULL STACK",
    tagColor: "#ffd23f",
    status: "FULL STACK",
    statusColor: "#ffd23f",
    name: "InverColombia",
    summary: "Dashboard administrativo con búsqueda de restaurantes vía Google Places.",
    stackShort: "Django · React · Redis",
    description:
      "Dashboard administrativo que busca restaurantes con la API de Google Places, con gestión de usuarios e historial de búsquedas.",
    screenshot: {
      src: "/proyectos/inverco.webp",
      alt: "Pantalla de resultados de búsqueda de restaurantes en InverColombia",
    },
    screenshotPlaceholder: "Captura de InverColombia",
    repos: [
      { label: "GITHUB · BACKEND", href: "https://github.com/agarciactg/inverco-back", tone: "primary" },
      { label: "GITHUB · FRONTEND", href: "https://github.com/agarciactg/inverco-front", tone: "dark" },
    ],
    details: [
      { term: "FUNCIONES", value: "Inicio de sesión · creación de usuarios · búsqueda de restaurantes por consulta y ciudad · historial de búsquedas." },
      { term: "MI ROL", value: "Desarrollo full stack: backend en Django con caché e integración con Google Places, y el panel en React." },
      { term: "BACKEND", value: "Django · PostgreSQL · Redis · autenticación por API Key · Google Places API · Docker" },
      { term: "FRONTEND", value: "React · Material-UI · Chart.js · Axios · React Router" },
    ],
  },
];

export const projectsUi = {
  openLabel: "VER MISIÓN ▶",
  closeLabel: "✕ CERRAR",
  /** CLAUDE.md §7: recuadro mientras Andrés pasa las imágenes. */
  screenshotPending: "Captura pendiente",
  locked: ["PRÓXIMA MISIÓN", "BLOQUEADA"],
} as const;

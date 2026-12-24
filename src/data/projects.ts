// Misiones del mundo 07. Textos literales de la referencia.

export interface ProjectRepo {
  label: string;
  href: string;
  tone: "primary" | "dark";
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectDetailField {
  term: string;
  value: string;
}

export interface Project {
  id: "mareapp" | "vortex" | "fisio" | "inverco";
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
  /** Galería de capturas; vacía → recuadro "Captura pendiente". */
  screenshots: readonly ProjectScreenshot[];
  screenshotPlaceholder: string;
  repos: ProjectRepo[];
  details: ProjectDetailField[];
}

export const projects: readonly Project[] = [
  {
    // Textos basados en los README de mareapp_back y legado_cartagena y en las capturas de Andrés.
    id: "mareapp",
    mission: "MISIÓN 7-1",
    tag: "FULL STACK + IA",
    tagColor: "#ff8a4c",
    status: "LA MÁS RECIENTE",
    statusColor: "#ff8a4c",
    name: "MareApp",
    summary: "Directorio de vendedores informales de Cartagena: registro y verificación, escáner QR, mapa y asistente con IA.",
    stackShort: "FastAPI · React · Firebase · Claude",
    description:
      "Cartagena, puesto a puesto: los vendedores informales se registran y solicitan su verificación; los consumidores, sin cuenta, escanean el QR del puesto o los encuentran en el mapa, y Casianna, una asistente virtual con IA, responde preguntas sobre la ciudad.",
    screenshots: [
      { src: "/proyectos/mareapp-inicio.webp", alt: "Portada de MareApp: «Cartagena, puesto a puesto», con los caminos Soy vendedor y Soy consumidor y una palenquera ilustrada", width: 1280, height: 654 },
      { src: "/proyectos/mareapp-vendedores.webp", alt: "Entrada de vendedores de MareApp: registrarse o iniciar sesión", width: 1280, height: 654 },
      { src: "/proyectos/mareapp-explorar.webp", alt: "Área de consumidores de MareApp: escanear un código QR o ver el mapa, sin cuenta", width: 1280, height: 654 },
      { src: "/proyectos/mareapp-escaner.webp", alt: "Escáner QR de MareApp con cámara, subida de foto o código escrito", width: 1280, height: 654 },
      { src: "/proyectos/mareapp-mapa.webp", alt: "Mapa de Cartagena en MareApp con vendedores verificados y filtros", width: 1280, height: 654 },
      { src: "/proyectos/mareapp-casianna.webp", alt: "Chat con Casianna, la asistente virtual de MareApp", width: 1280, height: 654 },
    ],
    screenshotPlaceholder: "Captura de MareApp",
    repos: [
      { label: "GITHUB · BACKEND", href: "https://github.com/agarciactg/mareapp_back", tone: "primary" },
      { label: "GITHUB · FRONTEND", href: "https://github.com/agarciactg/legado_cartagena", tone: "dark" },
    ],
    details: [
      { term: "FUNCIONES", value: "Registro de vendedores en 5 pasos con carga del carnet y estado de la solicitud · acceso con correo, Google, Microsoft o Facebook · escáner QR (cámara, foto o código escrito) · mapa de Google con vendedores verificados y en trámite · Casianna, asistente virtual con IA (Claude) sobre lugares, comida y precios aproximados." },
      { term: "MI ROL", value: "Desarrollo full stack: API REST en FastAPI y aplicación web en React con TypeScript." },
      { term: "BACKEND", value: "FastAPI · MongoDB (Motor async) · Pydantic v2 · JWT · Docker · Pytest" },
      { term: "FRONTEND", value: "React · TypeScript · Vite · Firebase (Auth, Firestore, Functions) · Google Maps · React Hook Form + Zod · Vitest · Playwright" },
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
    screenshots: [
      { src: "/proyectos/fisio-login.webp", alt: "Inicio de sesión del portal administrativo de Fisio Elite", width: 1280, height: 668 },
      { src: "/proyectos/fisio-dashboard.webp", alt: "Dashboard administrativo de Fisio Elite con ingresos, citas completadas, citas por semana, actividad reciente y citas por terapeuta", width: 1280, height: 668 },
      { src: "/proyectos/fisio-cita.webp", alt: "Ventana de detalle de una cita en Fisio Elite con hora, profesional y acceso a la ficha del paciente", width: 1280, height: 668 },
      { src: "/proyectos/fisio-agenda-dia.webp", alt: "Agenda de citas de Fisio Elite en vista diaria, con una columna por terapeuta", width: 1280, height: 668 },
      { src: "/proyectos/fisio-agenda-semana.webp", alt: "Agenda de citas de Fisio Elite en vista semanal", width: 1280, height: 668 },
      { src: "/proyectos/fisio-agenda-mes.webp", alt: "Agenda de citas de Fisio Elite en vista mensual con calendario y disponibilidad rápida", width: 1280, height: 668 },
    ],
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
    id: "vortex",
    mission: "MISIÓN 7-3",
    tag: "FULL STACK + IA",
    tagColor: "#ff3d8b",
    status: "COMPLETADA",
    statusColor: "#3cbf4a",
    name: "Vortex",
    summary: "Plataforma colaborativa de gestión de incidentes con asistente de IA (Orbidi Ticketing System).",
    stackShort: "FastAPI · Next.js · Gemini",
    description:
      "Orbidi Ticketing System: plataforma colaborativa para crear, gestionar y seguir incidentes, con un asistente de IA que entiende lenguaje natural.",
    screenshots: [],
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
    id: "inverco",
    mission: "MISIÓN 7-4",
    tag: "FULL STACK",
    tagColor: "#ffd23f",
    status: "FULL STACK",
    statusColor: "#ffd23f",
    name: "InverColombia",
    summary: "Dashboard administrativo con búsqueda de restaurantes vía Google Places.",
    stackShort: "Django · React · Redis",
    description:
      "Dashboard administrativo que busca restaurantes con la API de Google Places, con gestión de usuarios e historial de búsquedas.",
    screenshots: [
      {
        src: "/proyectos/inverco.webp",
        alt: "Pantalla de resultados de búsqueda de restaurantes en InverColombia",
        width: 1280,
        height: 673,
      },
    ],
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
  galleryPrev: "◀",
  galleryNext: "▶",
  galleryPrevAria: "Captura anterior",
  galleryNextAria: "Captura siguiente",
  galleryThumbsAria: "Capturas",
  locked: ["PRÓXIMA MISIÓN", "BLOQUEADA"],
} as const;

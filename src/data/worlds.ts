// Mundos del juego y su contenido. Textos literales de
// docs/diseno/referencia-juego.dc.html (renderVals() y el HTML).

import type { SpriteName } from "@/lib/sprites";

export interface WorldMeta {
  index: number;
  /** "00".."08" */
  num: string;
  /** Ancla de la sección: #nivel-00 … */
  anchor: string;
  /** Nombre en mayúsculas (HUD, cabecera). */
  name: string;
  /** Nombre en el menú de pausa. */
  menuLabel: string;
  /** Color del segmento de la barra de progreso del HUD. */
  segColor: string;
  /** Color de la etiqueta "NIVEL 0x". */
  kickerColor: string;
  /** Color de la banda separadora que sigue a este mundo (null en el último). */
  dividerColor: string | null;
  /** Párrafo introductorio bajo el título (null si el mundo no lo tiene). */
  intro: string | null;
  /** Fondo de la sección (CSS `background`), de la referencia. */
  background: string;
}

export const worlds: readonly WorldMeta[] = [
  { index: 0, num: "00", anchor: "nivel-00", name: "PRESS START", menuLabel: "Press Start", segColor: "#ffd23f", kickerColor: "#070d1f", dividerColor: "#ffd23f", intro: null, background: "#5ab0f0" },
  { index: 1, num: "01", anchor: "nivel-01", name: "THE CREATOR", menuLabel: "The Creator", segColor: "#3fd0ff", kickerColor: "#3fd0ff", dividerColor: "#3fd0ff", intro: "Mi base de operaciones: donde programo, estudio y convierto ideas en software.", background: "#1c2550" },
  { index: 2, num: "02", anchor: "nivel-02", name: "KNOWLEDGE UNLOCKED", menuLabel: "Knowledge Unlocked", segColor: "#ff8fbd", kickerColor: "#ff8fbd", dividerColor: "#ffc400", intro: "Mi inventario: lo que he aprendido y las herramientas que uso. Abre cada objeto. Los cofres cerrados esperan nuevas habilidades.", background: "linear-gradient(#1a0f3a, #2b1660 60%, #1a0f3a)" },
  { index: 3, num: "03", anchor: "nivel-03", name: "THE RIDER", menuLabel: "The Rider", segColor: "#ffc400", kickerColor: "#ffc400", dividerColor: "#e8412c", intro: "Mi moto amarilla y yo. Rodar es mi forma de sentir libertad: carreteras largas, curvas, montañas y lugares nuevos.", background: "#0d2a20" },
  { index: 4, num: "04", anchor: "nivel-04", name: "THE CHALLENGER", menuLabel: "The Challenger", segColor: "#e8412c", kickerColor: "#ff7a59", dividerColor: "#12c7c0", intro: "Correr me enseñó disciplina, constancia y superación. Cada kilómetro entrenado se convierte en una medalla.", background: "#2a0f14" },
  { index: 5, num: "05", anchor: "nivel-05", name: "THE WATER WORLD", menuLabel: "The Water World", segColor: "#12c7c0", kickerColor: "#e6fbff", dividerColor: "#f7f3e3", intro: "En el agua encuentro calma y disciplina. Brazada a brazada, también es un deporte que me apasiona.", background: "linear-gradient(#0aa7c4 0, #0b7fb0 20%, #0a4f8a 55%, #08254f 100%)" },
  { index: 6, num: "06", anchor: "nivel-06", name: "THE WORLD TRAVELER", menuLabel: "The World Traveler", segColor: "#f7f3e3", kickerColor: "#9fd8ff", dividerColor: "#3cbf4a", intro: "Me encanta conocer lugares lejanos. Cuando el destino queda muy lejos para la moto, tomo un avión.", background: "#13224a" },
  { index: 7, num: "07", anchor: "nivel-07", name: "MY PROJECTS", menuLabel: "My Projects", segColor: "#3cbf4a", kickerColor: "#3cbf4a", dividerColor: "#ff8a4c", intro: "Misiones full stack publicadas en mi GitHub. Selecciona una para ver qué resuelve, sus funciones, el stack y el código.", background: "repeating-linear-gradient(0deg, rgba(60,191,74,.07) 0 2px, transparent 2px 32px), repeating-linear-gradient(90deg, rgba(60,191,74,.07) 0 2px, transparent 2px 32px), #0b1a14" },
  { index: 8, num: "08", anchor: "nivel-08", name: "THE NEXT LEVEL", menuLabel: "The Next Level", segColor: "#ff8a4c", kickerColor: "#fff1a8", dividerColor: null, intro: null, background: "linear-gradient(#0a1438 0 18%, #2a2a7a 18% 34%, #7a3a8a 34% 46%, #e0586a 46% 56%, #ff8a4c 56% 66%, #ffd06a 66% 100%)" },
];

export const WORLD_COUNT = worlds.length;

/* ---------------------------------------------------------------
   Mundo 00 · PRESS START
   --------------------------------------------------------------- */
export const startWorld = {
  kicker: "NIVEL 00 · PRESS START",
  tagline:
    "Ingeniero Informático, motociclista, corredor, nadador y viajero de Cartagena. Cada mundo de este juego es un capítulo de mi vida.",
  startLabel: "START GAME",
  startTarget: "nivel-01",
  hint: "PULSA START O DESPLÁZATE ▼",
  shortcutsLabel: "ATAJOS ▸",
  shortcutsAria: "Atajos para reclutadores",
  shortcuts: [
    { label: "PROYECTOS", anchor: "nivel-07" },
    { label: "HABILIDADES", anchor: "nivel-02" },
    { label: "CONTACTO", anchor: "nivel-08" },
  ],
  cvLabel: "▼ CV PDF",
  heroAlt: "Andrés en pixel art, sonriendo con audífonos al cuello, listo para empezar el nivel",
  heroJumpAlt: "Andrés saltando para golpear un bloque",
  /** Cruceta táctil (solo en pantallas táctiles). */
  touch: {
    aria: "Controles táctiles de Andrés",
    left: "Mover a Andrés a la izquierda",
    right: "Mover a Andrés a la derecha",
    jump: "Saltar",
  },
  /** Marcador decorativo de la pantalla de inicio (estilo plataformas de 8 bits). */
  scoreboard: { player: "ANDRÉS", world: "MUNDO", worldValue: "0-0", year: "AÑO", yearValue: "2026" },
  /** Bloques flotantes: "code" suelta una moneda y queda vacío; "stone" se rompe y suelta una moneda. */
  blocks: ["code", "stone", "code", "stone", "code"] as ("code" | "stone")[],
  codeBlockLabel: "Golpear el bloque de código",
  emptyBlockLabel: "Bloque de código vacío",
  stoneBlockLabel: "Romper el bloque de piedra",
  brokenBlockLabel: "Bloque de piedra roto",
  /** Solo se muestra con ratón/teclado (pointer: fine). */
  controlsLabel: "TECLADO ▸",
  controlsHint: "◀ ▶ MOVER · ▲ SALTAR · ▼ SEGUIR",
};

/* ---------------------------------------------------------------
   Mundo 01 · THE CREATOR
   --------------------------------------------------------------- */
export const creatorWorld = {
  signLines: ["LEVEL", "UP!"],
  /** Código del monitor: `const andres = {…}`. Un array se pinta como [ "a", "b" ]. */
  code: {
    keyword: "const",
    variable: "andres",
    fields: [
      { key: "rol", value: "Ing. Informático" },
      { key: "base", value: "Cartagena, CO" },
      { key: "foco", value: ["software", "IA"] },
      { key: "modo", value: "aprender_siempre" },
    ] as ReadonlyArray<{ key: string; value: string | readonly string[] }>,
  },
  codingAlt: "Andrés programando de espaldas frente a sus monitores",
  terminal: ["$ git status", "listo para el primer commit"],
  /** Minijuego: escribir el código del monitor (teclado en escritorio, toques en móvil). */
  typing: {
    hintKeys: "PULSA TECLAS PARA PROGRAMAR",
    hintTap: "TOCA LA PANTALLA PARA PROGRAMAR",
    screenLabel: "Monitor de código: pulsa para escribir",
    terminalBusy: "$ escribiendo código…",
    controlsLabel: "TECLADO ▸",
    controlsHint: "ESCRIBE CUALQUIER LETRA PARA PROGRAMAR",
    charsPerKey: 3,
    charsPerTap: 8,
  },
  commitTerminal: ["$ git commit", "[main] primer commit ✓"],
  commitLabel: "▶ git commit",
  commitDoneLabel: "✓ COMMIT HECHO",
  playerCardTitle: "FICHA DEL JUGADOR",
  playerCard: [
    { term: "NOMBRE", value: "Andrés Alfonso García Álvarez" },
    { term: "CLASE", value: "Ingeniero Informático" },
    { term: "GREMIO", value: "Corporación Universitaria Autónoma de Nariño (Aunar)" },
    { term: "BASE", value: "Cartagena, Colombia" },
    { term: "FOCO", value: "Desarrollo de software · Inteligencia artificial" },
    { term: "STACK", value: "Python · TypeScript · FastAPI · Django · React · Next.js" },
    { term: "PASIVA", value: "Aprender siempre" },
  ],
  speaker: "ANDRÉS",
  dialog: [
    "¡Hola, viajero! Soy Andrés García, Ingeniero Informático de Cartagena.",
    "Me formé en la Corporación Universitaria Autónoma de Nariño. Ahí desbloqueé mi título.",
    "Construyo aplicaciones full stack con Python, React y TypeScript, y me apasiona la inteligencia artificial.",
    "Pero esto no es solo código: sigue avanzando y conoce al motociclista, al corredor, al nadador y al viajero.",
  ],
  dialogNext: "▼ SIGUIENTE",
  dialogRepeat: "↺ REPETIR",
};

/* ---------------------------------------------------------------
   Mundo 02 · KNOWLEDGE UNLOCKED  (objetos en skills.ts)
   --------------------------------------------------------------- */
export const knowledgeWorld = {
  inventoryTitle: "INVENTARIO",
  selectedTitle: "OBJETO SELECCIONADO",
  /** Interacción tipo menú de RPG (cursor, NEW, contador). */
  newBadge: "NEW",
  examinedLabel: "EXAMINADOS",
  completeLabel: "¡INVENTARIO COMPLETO!",
  controlsLabel: "TECLADO ▸",
  controlsHint: "TAB PARA ENTRAR · ◀ ▶ ▲ ▼ PARA ELEGIR",
};

/* ---------------------------------------------------------------
   Mundo 03 · THE RIDER
   --------------------------------------------------------------- */
export const riderWorld = {
  startLabel: "▶ ENCENDER MOTO",
  stopLabel: "■ DETENER LA MOTO",
  motorLabel: "MOTOR:",
  motorOn: "ENCENDIDO",
  motorOff: "APAGADO",
  modeLine: "MODO: LIBERTAD",
  signNewDestination: "NUEVO DESTINO ▸",
  signTurn: "↱",
  riderAlt: "Andrés con casco conduciendo su moto amarilla",
  riderWheelieAlt: "Andrés haciendo un caballito en su moto amarilla",
  /** Controles de pilotaje (teclado en escritorio, botones en móvil). */
  drive: {
    speedLabel: "VEL",
    speedUnit: "KM/H",
    distanceLabel: "DIST",
    distanceUnit: "KM",
    wheelieLabel: "CABALLITOS",
    brakeLabel: "◀ FRENAR",
    wheelieButton: "▲ CABALLITO",
    throttleLabel: "ACELERAR ▶",
    controlsAria: "Controles de la moto",
    controlsLabel: "TECLADO ▸",
    controlsHint: "▶ ACELERAR · ◀ FRENAR · ▲ CABALLITO",
  },
  cards: [
    { title: "LA MÁQUINA", text: "Una TVS Raider amarilla y negra: mi compañera de carretera." },
    { title: "LA MISIÓN", text: "Salir a la vía, tomar curvas entre montañas y descubrir lugares recorriendo carreteras." },
    { title: "EL EQUIPO", text: "Casco integral, guantes y ganas de aventura. Siempre con seguridad." },
  ],
};

/* ---------------------------------------------------------------
   Mundo 04 · THE CHALLENGER
   --------------------------------------------------------------- */
export const challengerWorld = {
  crossLabel: "▶ CRUZAR LA META",
  againLabel: "↺ CORRER OTRA VEZ",
  finishSign: "META",
  finishBanner: "¡FINISH LINE!",
  towerAlt: "Torre del Reloj de Cartagena en pixel art",
  runnerAlt: "Andrés corriendo con camiseta de carrera y dorsal",
  celebrateAlt: "Andrés celebrando en la meta con los brazos arriba",
  medals: [
    {
      sprite: "medal" as SpriteName,
      alt: "Medalla de bronce de 21 kilómetros",
      badge: "★ LOGRO DESBLOQUEADO",
      title: "21K · Media Maratón del Mar",
      detail: "Cartagena · 2026 · Dorsal 887 · Meta frente a la Torre del Reloj",
    },
    {
      sprite: "medal_g" as SpriteName,
      alt: "Medalla dorada de 5 kilómetros",
      badge: "★ LOGRO DESBLOQUEADO",
      title: "5K · Carrera 2026",
      detail: "Cartagena · 2026 · Medalla de finisher",
    },
  ],
  quote: "“He conseguido medallas y metas que alguna vez pensé que serían imposibles.”",
  values: "DISCIPLINA · CONSTANCIA · SUPERACIÓN",
};

/* ---------------------------------------------------------------
   Mundo 05 · THE WATER WORLD
   --------------------------------------------------------------- */
export const waterWorld = {
  fishLabel: "Atrapar el pez dorado",
  swimmerAlt: "Andrés nadando con gorro rosado y gafas",
  cards: [
    { title: "PISCINA", text: "Entreno por carriles con gorro y gafas: técnica, ritmo y constancia." },
    { title: "MAR ABIERTO", text: "Nado en el mar con boya de seguridad: el mismo reto, sin paredes." },
    { title: "PADDLE", text: "También remo de pie sobre tabla. Otra forma de explorar el agua." },
  ],
  hint: "PISTA: ATRAPA EL PEZ DORADO PARA UN LOGRO SECRETO DEL AGUA",
  swim: {
    controlsLabel: "TECLADO ▸",
    controlsHint: "◀ ▶ NADAR (MANTÉN = TURBO) · ▲ BURBUJAS",
    controlsAria: "Controles del nadador",
    leftLabel: "◀ NADAR",
    bubblesButton: "▲ BURBUJAS",
    rightLabel: "NADAR ▶",
    fishLabel: "PECES DORADOS",
    bubblesLabel: "BURBUJAS",
    turboLabel: "TURBO",
  },
};

/* ---------------------------------------------------------------
   Mundo 06 · THE WORLD TRAVELER  (lógica de renderVals: trip 0..5)
   --------------------------------------------------------------- */
export const travelerWorld = {
  airportSign: "AEROPUERTO · SALIDAS",
  gate: "G06",
  destinationBanner: "DESTINO DESBLOQUEADO",
  travelerAlt: "Andrés viajero con chaqueta café y gafas de sol",
  planeAlt: "Avión",
  destinationAlt: "Andrés frente a una laguna de páramo",
  pass: {
    title: "PASE DE ABORDAR",
    fields: [
      { term: "PASAJERO", value: "Andrés García" },
      { term: "CLASE", value: "Aventura" },
      { term: "ORIGEN", value: "Cartagena" },
      { term: "DESTINO", value: null }, // dinámico: destinationHidden / destinationName
      { term: "PUERTA", value: "06" },
      { term: "ASIENTO", value: "1UP" },
    ],
  },
  destinationHidden: "? ? ?",
  destinationName: "Laguna de páramo",
  steps: [
    "Llego al aeropuerto",
    "Preparo el equipaje",
    "Voy a la puerta de embarque",
    "Subo al avión",
    "Despegamos entre las nubes",
    "Nuevo destino descubierto",
  ],
  /** Estado para lectores de pantalla: {n}, {total} y {step}. */
  stepStatus: "Paso {n} de {total}: {step}",
  backLabel: "◀ ATRÁS",
  nextLabel: "SIGUIENTE ▶",
  restartLabel: "↺ OTRO VIAJE",
  /** Cielo por paso. */
  skies: [
    "linear-gradient(#5aa8f0, #bfe4ff)",
    "linear-gradient(#5aa8f0, #bfe4ff)",
    "linear-gradient(#4a90e0, #ffd9a0)",
    "linear-gradient(#4a80d8, #ffb88a)",
    "linear-gradient(#2f6fd0, #8fc8ff)",
    "linear-gradient(#1f5fd0, #8fc8ff)",
  ],
  /** Avión por paso: [left, bottom, rotación]. */
  plane: [
    ["58%", "80px", "0deg"],
    ["58%", "80px", "0deg"],
    ["58%", "80px", "0deg"],
    ["50%", "80px", "0deg"],
    ["44%", "230px", "-10deg"],
    ["110%", "300px", "-10deg"],
  ],
  /** Posición del viajero por paso. */
  travelerLeft: ["14%", "28%", "44%", "56%", "56%", "56%"],
};

/* ---------------------------------------------------------------
   Mundo 07 · MY PROJECTS  (misiones en projects.ts)
   --------------------------------------------------------------- */

/* ---------------------------------------------------------------
   Mundo 08 · THE NEXT LEVEL
   --------------------------------------------------------------- */
export const nextLevelWorld = {
  kicker: "NIVEL 08 · THE NEXT LEVEL",
  headline: ["LEVEL UP.", "NEVER STOP EXPLORING."],
  subhead: "Cada meta es un nuevo comienzo. Cada desafío, una oportunidad para evolucionar.",
  body: "Terminar de conocer mi historia no significa que la aventura haya terminado. Siempre hay algo nuevo por aprender, construir y descubrir.",
  acceptLabel: "▶ ACEPTAR EL SIGUIENTE NIVEL",
  acceptedLabel: "✓ SIGUIENTE NIVEL ACEPTADO",
  connectTitle: "CONECTA CONMIGO",
  cvLabel: "▼ DESCARGAR CV (PDF)",
  form: {
    title: "ENVÍA UN MENSAJE · PLAYER 2",
    nameLabel: "NOMBRE",
    emailLabel: "CORREO",
    messageLabel: "MENSAJE",
    submitLabel: "▶ ENVIAR",
    /**
     * Estados del envío. La referencia mostraba "¡MENSAJE LISTO! (FALTA CONECTAR
     * EL ENVÍO)"; CLAUDE.md prohíbe fingir el envío, así que hay dos caminos:
     * con NEXT_PUBLIC_FORM_ENDPOINT se envía de verdad; sin él se abre mailto:.
     * (Textos propuestos en la Fase 6, pendientes de aprobación de Andrés.)
     */
    status: {
      sending: "ENVIANDO…",
      sent: "¡MENSAJE ENVIADO! GRACIAS, PLAYER 2.",
      error: "NO SE PUDO ENVIAR. ESCRÍBEME DIRECTAMENTE A",
      mailto: "SE ABRIÓ TU APP DE CORREO CON EL MENSAJE. ENVÍALO DESDE AHÍ.",
    },
    mailSubject: "Mensaje desde el portafolio",
  },
  closingPhrase: "“No todo en la vida es alegría, también hay enyucados y caballitos.”",
  closingSprites: [
    { sprite: "alegria" as SpriteName, label: "ALEGRÍA", alt: "Alegría, dulce cartagenero" },
    { sprite: "enyucado" as SpriteName, label: "ENYUCADO", alt: "Enyucado" },
    { sprite: "caballito" as SpriteName, label: "CABALLITO", alt: "Caballito de papaya" },
  ],
  /** Desfile de personajes de los créditos (decorativo). */
  creditSprites: ["dev", "rider", "runner", "swim_front", "travel", "pro"] as SpriteName[],
  finalPhrase: "LA VIDA ES UNA AVENTURA Y SIEMPRE EXISTE UN NUEVO NIVEL POR DESBLOQUEAR.",
  backToStart: "CONTINUE? ▶ VOLVER AL INICIO",
};

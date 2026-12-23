// Etiquetas de interfaz del HUD y de los overlays (referencia: HUD y OVERLAYS).

export const hudUi = {
  avatarAlt: "Andrés",
  homeAnchor: "nivel-00",
  worldPrefix: "MUNDO",
  progressAria: "Progreso de la aventura",
  achievementsAria: "Ver logros",
  soundPrefix: "SONIDO: ",
  soundOn: "ON",
  soundOff: "OFF",
  musicOn: "MÚSICA: ON",
  musicOff: "MÚSICA: OFF",
  volumeLabel: "VOL",
  menuLabel: "☰ MENÚ",
} as const;

export const pauseMenuUi = {
  dialogAria: "Menú de pausa",
  title: "PAUSA",
  closeLabel: "✕ CERRAR",
  worldsTitle: "SELECCIONA UN MUNDO",
  worldsAria: "Mundos",
  recruiterTitle: "MODO RECLUTADOR",
  recruiterLinks: [
    { label: "PROYECTOS", anchor: "nivel-07", color: "#3cbf4a" },
    { label: "HABILIDADES", anchor: "nivel-02", color: "#3fd0ff" },
    { label: "CONTACTO", anchor: "nivel-08", color: "#ffd23f" },
  ],
  cvLabel: "▼ CV PDF",
  cvColor: "#ff8a4c",
} as const;

export const achievementsUi = {
  dialogAria: "Logros",
  title: "LOGROS",
  closeLabel: "✕ CERRAR",
} as const;

export const backToTopUi = {
  label: "▲ TOP",
  aria: "Volver al inicio de la página",
  anchor: "nivel-00",
} as const;

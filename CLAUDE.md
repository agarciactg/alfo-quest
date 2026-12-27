@AGENTS.md

# ANDRÉS – THE ADVENTURE OF LIFE · Guía del proyecto

Portafolio personal de **Andrés Alfonso García Álvarez** (Ingeniero Informático, Cartagena) convertido en un videojuego retro pixel art de 8/16 bits. El visitante avanza con el scroll vertical por 9 "mundos", cada uno un capítulo de su vida. Debe ser memorable, pero seguir siendo un portafolio profesional: un reclutador tiene que encontrar en segundos los proyectos, el stack, el contacto y el CV.

> Lee este archivo completo al inicio de cada sesión. Trabaja por fases (al final) y detente al terminar cada una para que Andrés la revise.

---

## 1. Fuentes de verdad (en este orden)

1. **`docs/diseno/referencia-juego.dc.html`**: el diseño aprobado, ya probado en navegador. Contiene TODOS los textos, colores, layout, animaciones CSS, mundos, interacciones y lógica (sonido, logros, viaje, misiones).
   - Es un archivo de una herramienta de diseño: HTML con huecos `{{ variable }}`, etiquetas `<sc-if>` (condicionales) y `<sc-for>` (listas), y un `<script type="text/x-dc">` con `class Component extends DCLogic`. **No lo ejecutes ni copies su runtime.** Léelo como especificación:
     - Los `{{ x }}` vienen de `renderVals()` en el script del final.
     - Los SVG con `<path>` son sprites dibujados píxel a píxel: en el proyecto **usa los PNG** de `docs/recursos/` en lugar de esos SVG.
     - Los `@keyframes` y clases del `<style>` dentro de `<helmet>` son las animaciones aprobadas.
   - Copia los textos **literalmente** (están revisados y son reales).
2. **`docs/brief-original.md`**: el brief completo de Andrés (visión, niveles, reglas).
3. **`docs/recursos/`**: sprites y spritesheets en PNG a escala 1x, más `sprites.json` (mapas de píxeles y paletas por si hay que generar variantes).

**Nunca modifiques `docs/`.**

---

## 2. Reglas que no se negocian

- **No inventes datos**: ni tecnologías, porcentajes, fechas, tiempos de carrera, cargos, empresas ni certificaciones. Si falta algo, deja un placeholder visible `[POR COMPLETAR: …]` y avísame.
- **Sin copiar propiedad intelectual** (Nintendo, Mario, etc.). Toda la estética es original.
- **Sonido y música activados por defecto** (decisión de Andrés, sustituye a "sonido apagado"). Los navegadores bloquean el audio hasta el primer gesto, así que la música arranca con el primer clic, toque o tecla. Controles visibles (on/off, música, volumen) para apagarlo.
- **`prefers-reduced-motion`**: sin parallax, sin bucles ni scroll suave; todo en su estado final. Usa `gsap.matchMedia()` y las reglas CSS de la referencia.
- **Responsive de verdad** (no un escritorio encogido): móvil 360–430 px, tablet y escritorio. Sin scroll horizontal nunca. Botones táctiles de ≥44 px de alto.
- **Accesibilidad**: `<button>`, `<a>`, `<label>` reales; `alt` en imágenes; sprites decorativos con `aria-hidden`; foco visible; contraste AA.
- **Rendimiento**: los sprites son PNG diminutos animados con CSS `steps()`. **Nada de Canvas, PixiJS ni Three.js.** Las animaciones solo usan `transform` y `opacity`.
- **Sin librerías extra** más allá de las del stack, salvo que lo justifiques y te lo apruebe.

---

## 3. Stack (ya instalado)

- **Next.js** (App Router, `src/`), **TypeScript**, **Tailwind CSS v4** (tokens con `@theme` en `globals.css`), ESLint.
- **GSAP + `@gsap/react`** (hook `useGSAP`) con **ScrollTrigger** para todo lo que depende del scroll: parallax, entrada de cada mundo, HUD del mundo actual y barra de progreso.
- Animaciones de sprites y ambiente (nubes, olas, burbujas, parpadeos): **CSS**, como en la referencia.
- Estado global (logros, sonido, volumen): **React Context** + `localStorage` para recordar los logros. Sin Redux ni Zustand.
- Sonido: **Web Audio API** en un hook `useSound` (port directo de `tone()`, `sfx()` y `startMusic()` de la referencia).
- **Exportación estática**: `next.config.ts` con `output: 'export'`, `images: { unoptimized: true }` y `trailingSlash: true` (rutas `/en/`, `/pt/`). Despliegue en **Vercel** conectado al repo (cada push a `main` publica). La URL del sitio sale de `VERCEL_PROJECT_PRODUCTION_URL` (o `NEXT_PUBLIC_SITE_URL` si se define).
- Fuentes con `next/font/google`: **Press Start 2P** (HUD, etiquetas, botones), **Pixelify Sans** (títulos de mundo), **Space Grotesk** (texto de lectura).
- Componentes de GSAP siempre en archivos `"use client"`. Nada de `window` en el render del servidor.

---

## 4. Tokens de diseño

| Token | Valor | Uso |
|---|---|---|
| ink | `#070d1f` | fondo base, texto sobre amarillo |
| panel | `#0e1530` | paneles oscuros |
| cream | `#f7f3e3` | texto principal, bordes de panel |
| muted | `#c9d0ee` / `#b8c0e0` | texto secundario |
| gold | `#ffd23f` | monedas, logros, botones primarios |
| red | `#e8412c` | sombras de título, bordes, acentos |
| red-deep | `#cf3620` | fondo de START, cerrar y botones rojos con texto blanco (AA) |
| blue | `#1f6fe0` | carrera, detalles |
| cyan | `#3fd0ff` | foco, mundo 01 |
| pink | `#ff3d8b` | gorro de natación, chips |
| green | `#3cbf4a` | éxito, mundo 07 |
| moto | `#ffc400` | mundo 03 |
| water | `#12c7c0` | mundo 05 |

- Paneles: borde de 4 px sólido + sombra dura `6px 6px 0 #000`. Sin `border-radius` (estética pixel).
- Botones: fuente Press Start 2P de 9–13 px, borde 3–4 px negro, sombra dura; al hacer `:active` se mueven 3 px y pierden la sombra.
- Separador entre mundos: banda de 40 px a rayas (`repeating-linear-gradient`) que se desplaza (keyframe `wipe`).

---

## 5. Sprites

- PNG 1x en `docs/recursos/sprites/`. Cópialos a `public/sprites/` cuando los necesites.
- Escálalos solo por múltiplos enteros (×3, ×4, ×5, ×6, ×8) con `image-rendering: pixelated`.
- Spritesheets en `docs/recursos/spritesheets/`: frames en horizontal, del mismo tamaño (ver `sprites.json`). Anímalos con `background-position` + `steps(n)`.
- Crea un componente `<Sprite name scale alt? />` y otro `<AnimatedSprite sheet scale fps playing />` (con `playing=false` se queda en el frame 0; también si hay movimiento reducido).
- Personaje: `dev` (protagonista), `back` (programando de espaldas), `rider` / `moto`, `runner`, `swim_*`, `travel`, `pro`, `runner_up` (celebrando), `dev_jump`.
- Objetos: `coin`, `star`, `star_off`, `chest`, `medal`, `medal_g`, `fish`, `fish2`, `tower` (Torre del Reloj), `palm`, `palm_sil`, `sun`, `gull`, `cloud`, `cloud_sun`, `plane`, `suitcase`, `heart`, `alegria`, `enyucado`, `caballito`.
- Íconos del sitio (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`): la cara de `dev` sobre ink con marco dorado, generados con `scripts/gen-favicon.py`.
- Logos de tecnologías (originales del proyecto, mundo 02): `logo_python`, `logo_ts`, `logo_fastapi`, `logo_django`, `logo_react`, `logo_data` (PostgreSQL), `logo_docker`, `logo_auth` (Google), `logo_ia` (Gemini). Reinterpretados en pixel art 16x16 con `scripts/gen-tech-logos.py`.

---

## 6. Estructura sugerida

```
src/
  app/            layout.tsx (fuentes, metadatos SEO/OG, lang="es"), page.tsx, globals.css
  components/
    hud/          Hud, PauseMenu, AchievementsModal, Toast
    worlds/       World00Start … World08NextLevel (un archivo por mundo)
    ui/           PixelButton, PixelPanel, WorldHeader, WorldDivider, Sprite, AnimatedSprite
  context/        GameContext (logros, mundo actual, sonido, volumen)
  hooks/          useSound, useWorldTracker
  data/           profile.ts, worlds.ts, skills.ts, projects.ts, achievements.ts
public/  cv/CV-Andres-Garcia.pdf · proyectos/inverco.webp · sprites/
```

Todo el contenido (textos, proyectos, habilidades, logros, enlaces) vive en `src/data/*.ts`, tipado. Los componentes no tienen textos de contenido escritos a mano.

### Idiomas (i18n)

- Español en `/`, inglés en `/en` y portugués de Brasil en `/pt` (`src/i18n/config.ts`). Cada idioma es una página estática: `app/(es)/`, `app/en/` y `app/pt/` comparten `app/shell.tsx` (`<html lang>`, metadatos, hreflang) y `app/GamePage.tsx`.
- `src/data/*.ts` es la fuente en español; `src/i18n/es.ts` lo reúne en un paquete `Content`. `src/i18n/en.ts` y `src/i18n/pt.ts` tienen la misma forma: toman la estructura del español (colores, enlaces, imágenes) y sustituyen solo los textos (`withTexts`).
- Los componentes leen los textos con `useContent()` (`src/context/ContentContext.tsx`); el servidor solo envía al navegador el idioma de la página. **Todo texto nuevo se añade en los tres idiomas** (TypeScript avisa si falta en `en.ts` o `pt.ts`).
- Selector de idioma en el HUD (desplegable) y en el menú de pausa; conserva el mundo actual y recuerda la elección (`localStorage` `aq-lang`).
- CV por idioma: `public/cv/CV-Andres-Garcia.pdf`, `-EN.pdf` y `-PT.pdf`, generados desde `scripts/cv/*.html`.

---

## 7. Datos clave

- **Contacto**: GitHub `https://github.com/agarciactg` · LinkedIn `https://www.linkedin.com/in/agarciactg/` · `mailto:agarciactg@gmail.com`.
- **CV**: `/cv/CV-Andres-Garcia.pdf` con el atributo `download`. Aparece en los atajos de la pantalla de inicio, en el menú de pausa y en el mundo 08.
- **Proyectos (mundo 07)**, en este orden: MareApp (`mareapp_back`, `legado_cartagena`), Fisio Elite (`fisio-elite-back`, `fisio-elite-front`), Vortex (`vortex-back`, `vortex-front`) e InverColombia (`inverco-back`, `inverco-front`). Cada misión tiene una galería de capturas (`screenshots`) en `/proyectos/*.webp`; Vortex lleva el recuadro "Captura pendiente" hasta que Andrés pase las imágenes.
- **Logros (8)**: FIRST COMMIT, KNOWLEDGE UNLOCKED, ROAD EXPLORER, FINISH LINE, WATER EXPLORER, WORLD DISCOVERER, PROJECT BUILDER y NEXT LEVEL. El disparador de cada uno está en `badgeDefs()` de la referencia. Hay además un secreto: la luna de la pantalla de inicio.
- **Frase obligatoria (cierre)**: "No todo en la vida es alegría, también hay enyucados y caballitos." (con los sprites `alegria`, `enyucado` y `caballito`).

---

## 8. Mundos (resumen; el detalle está en la referencia)

| # | Mundo | Escena | Interacción |
|---|---|---|---|
| 00 | PRESS START | **Nivel de plataformas original** (decisión de Andrés, sustituye al atardecer en la playa de la referencia): marcador, cielo azul, nubes, colinas escalonadas, suelo de piedra coralina, bloques `</>` y un cangrejo caribeño original (`crab-walk`) que patrulla de lado. Nada de Mario/Nintendo | START GAME (anclaje a 01), atajos (Proyectos, Habilidades, Contacto, CV), bloques que sueltan monedas, luna secreta; ← → ↑ en escritorio y cruceta táctil discreta sobre el suelo (solo pantallas táctiles) |
| 01 | THE CREATOR | Habitación gamer: ventana nocturna, repisa, monitores con código, café | Diálogo de 4 pasos, `git commit` → FIRST COMMIT, ficha del jugador |
| 02 | KNOWLEDGE UNLOCKED | Inventario | Seleccionar objeto → panel de detalle; el título → KNOWLEDGE UNLOCKED |
| 03 | THE RIDER | Carretera con parallax (montañas, palmeras, señales) | Encender la moto: activa el parallax y el sonido → ROAD EXPLORER |
| 04 | THE CHALLENGER | Torre del Reloj, muralla, meta | Cruzar la meta → confeti → FINISH LINE; medallas 21K y 5K |
| 05 | THE WATER WORLD | Submarino: rayos de luz, burbujas, peces, algas y delfines (`dolphin-swim`, original) en ambos sentidos, uno saltando | Andrés nada solo; ◀ ▶ (mantener = turbo) y ▲ burbujas, también con botones. Tocar el pez dorado (tras tomar el control) o pulsarlo → WATER EXPLORER; el pez escapa |
| 06 | THE WORLD TRAVELER | Aeropuerto → despegue → laguna de páramo | 6 pasos con pase de abordar → WORLD DISCOVERER |
| 07 | MY PROJECTS | Pantalla de selección de misiones | Abrir una misión → detalle → PROJECT BUILDER |
| 08 | THE NEXT LEVEL | Amanecer en la montaña | Aceptar el siguiente nivel → NEXT LEVEL; contacto, CV, formulario, frase y créditos |

**HUD fijo**: nombre, mundo actual (ScrollTrigger), barra de 9 segmentos, logros x/8, sonido, música, volumen y MENÚ (pausa con todos los mundos y el modo reclutador).

**404 y sin conexión**:
- `app/global-not-found.tsx` (flag `experimental.globalNotFound`): 404 temática para todo el sitio. Se pinta fuera de los layouts del juego, con los tres idiomas; un script elige el del visitante (prefijo de la URL, luego `aq-lang`).
- `app/(status)/offline/page.tsx`: página sin conexión (Andrés en un islote), misma técnica de idiomas. Reintenta sola al volver la red y ofrece "jugar sin conexión" si el juego está guardado.
- `/sw.js` lo genera `app/sw.js/route.ts` con `src/lib/service-worker.ts`: guarda al instalarse las páginas de cada idioma, `/offline`, sus archivos de `/_next/static`, los sprites, las capturas y los CV. Páginas: primero la red; si falla, la copia guardada o `/offline`. Solo se registra en producción (`ServiceWorkerRegister`).
- Aviso dentro del juego (`ConnectionStatus`): "SIN CONEXIÓN" mientras no hay red y "CONEXIÓN RECUPERADA" al volver.

**Formulario de contacto**: déjalo preparado para un servicio externo (por ejemplo Formspree) con `NEXT_PUBLIC_FORM_ENDPOINT`. Si la variable no existe, abre `mailto:` con los datos del formulario. Nunca finjas que el mensaje se envió.

---

## 9. Fases de trabajo

Al terminar **cada fase**: `npm run lint` y `npm run build` sin errores, revisa a 375 px y a 1440 px, haz un commit (`feat(fase-N): …`) y **detente** con un resumen corto de lo hecho y lo pendiente.

1. **Base**: tokens en `globals.css`, fuentes, `layout.tsx` con SEO/OG en español, `output: 'export'`, `src/data/*` con todo el contenido tipado, `GameContext`, `useSound`, componentes UI (`PixelButton`, `PixelPanel`, `Sprite`, `AnimatedSprite`, `WorldDivider`), sprites copiados a `public/`.
2. **HUD + Mundo 00** (atardecer en la playa) + menú de pausa + modal de logros + toast. El HUD sigue el mundo activo con ScrollTrigger.
3. **Mundos 01 y 02.**
4. **Mundos 03 y 04** (parallax con GSAP que se pausa con la moto apagada; confeti).
5. **Mundos 05 y 06** (escena submarina y viaje en 6 pasos con transiciones `steps()`).
6. **Mundos 07 y 08** (misiones, CV, contacto, formulario y créditos con la frase).
7. **Pulido**: transiciones entre mundos, revisión de movimiento reducido, accesibilidad (teclado y lector de pantalla), Lighthouse ≥ 90 en Performance, Accessibility y SEO, y página 404 temática. Hecho: 404, modo sin conexión, enlace "Saltar al juego", contraste AA de los botones rojos (Lighthouse móvil 91/100/100/100, escritorio 100/100/100/100).

Si algo de la referencia no se puede trasladar tal cual, propón la alternativa más cercana antes de cambiarlo.

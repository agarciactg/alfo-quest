// Código del service worker (lo sirve app/sw.js/route.ts). Sin librerías.
//
// - Al instalarse guarda las páginas de cada idioma, /offline, los archivos de
//   /_next/static que esas páginas usan (JS, CSS y fuentes), los sprites, las
//   capturas y los CV: quien ya visitó el juego puede seguir jugando sin red.
// - Páginas: primero la red (siempre la versión publicada) y, si falla, la
//   copia guardada o /offline.
// - /_next/static (archivos con hash): primero la caché.
// - Imágenes, PDF e íconos: la caché al instante y se actualiza en segundo plano.

interface SwOptions {
  version: string;
  pages: string[];
  assets: string[];
}

export function serviceWorkerSource({ version, pages, assets }: SwOptions): string {
  return `/* ANDRÉS – THE ADVENTURE OF LIFE · service worker ${version} */
const CACHE = "aq-${version}";
const PAGES = ${JSON.stringify(pages)};
const ASSETS = ${JSON.stringify(assets)};
const OFFLINE = "/offline/";

const nextAssets = (text) => text.match(/\\/_next\\/static\\/[^"'()\\s\\\\]+/g) || [];

async function precache() {
  const cache = await caches.open(CACHE);
  const found = new Set();
  await Promise.all(PAGES.map(async (page) => {
    const res = await fetch(page, { cache: "reload" });
    if (!res.ok) throw new Error(page + " " + res.status);
    await cache.put(page, res.clone());
    nextAssets(await res.text()).forEach((u) => found.add(u));
  }));
  const css = [...found].filter((u) => u.endsWith(".css"));
  await Promise.all(css.map(async (u) => {
    try { const r = await fetch(u); if (r.ok) nextAssets(await r.text()).forEach((x) => found.add(x)); } catch (e) {}
  }));
  // Un archivo que falle no impide instalar: se guardará al usarse.
  await Promise.all([...found, ...ASSETS].map((u) => cache.add(u).catch(() => {})));
}

self.addEventListener("install", (e) => {
  e.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("aq-") && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Clave de página con barra final (/en, /en/ y /en/index.html → /en/).
const pageKey = (url) => { const p = url.pathname.replace(/index\\.html$/, "").replace(/\\.html$/, ""); return p.endsWith("/") ? p : p + "/"; };

async function page(req) {
  const url = new URL(req.url);
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok && PAGES.includes(pageKey(url))) cache.put(pageKey(url), res.clone());
    return res;
  } catch (err) {
    return (await cache.match(pageKey(url))) || (await cache.match(OFFLINE)) || Response.error();
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

async function staleWhileRevalidate(req, e) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req, { ignoreSearch: true });
  const update = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
  if (hit) { e.waitUntil(update.catch(() => {})); return hit; }
  return update;
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") return e.respondWith(page(req));
  if (url.pathname.startsWith("/_next/static/")) return e.respondWith(cacheFirst(req));
  if (/\\.(png|webp|jpe?g|svg|ico|pdf|woff2?)$/.test(url.pathname)) return e.respondWith(staleWhileRevalidate(req, e));
});
`;
}

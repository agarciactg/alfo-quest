import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { LOCALES, localePath } from "@/i18n/config";
import { serviceWorkerSource } from "@/lib/service-worker";

// /sw.js se genera en el build (exportación estática): incluye la lista real
// de imágenes y CV de public/ y una versión nueva en cada build, para que el
// service worker se actualice y borre la caché anterior.
export const dynamic = "force-static";

const PUBLIC = path.join(process.cwd(), "public");
const PRECACHE_DIRS = ["sprites", "proyectos", "cv"];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? files(full) : [full];
  });
}

export function GET() {
  const assets = PRECACHE_DIRS.flatMap((d) => files(path.join(PUBLIC, d))).map((f) => "/" + path.relative(PUBLIC, f).split(path.sep).join("/"));
  const pages = [...LOCALES.map(localePath), "/offline/"];
  const source = serviceWorkerSource({ version: Date.now().toString(36), pages, assets });
  return new Response(source, {
    headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" },
  });
}

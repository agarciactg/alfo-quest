import type { NextConfig } from "next";

// Exportación estática (se publica en Vercel, que despliega en cada push a main).
// `cacheComponents` y `partialPrefetching` venían del starter, pero Next 16
// no los soporta con `output: 'export'` (ver docs: guides/static-exports.md).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Cada página como carpeta con index.html (/en/, /pt/, /offline/): funciona en cualquier hosting estático.
  trailingSlash: true,
  // 404 única para todo el sitio (hay varios layouts raíz): app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

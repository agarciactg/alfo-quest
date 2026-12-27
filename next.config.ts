import type { NextConfig } from "next";

// Exportación estática (se publica en GitHub Pages: .github/workflows/deploy.yml).
// `cacheComponents` y `partialPrefetching` venían del starter, pero Next 16
// no los soporta con `output: 'export'` (ver docs: guides/static-exports.md).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages: cada página como carpeta con index.html (/en/, /pt/, /offline/).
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

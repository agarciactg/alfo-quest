import type { NextConfig } from "next";

// Exportación estática (se despliega en Vercel como sitio estático).
// `cacheComponents` y `partialPrefetching` venían del starter, pero Next 16
// no los soporta con `output: 'export'` (ver docs: guides/static-exports.md).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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

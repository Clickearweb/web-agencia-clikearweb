import type { NextConfig } from "next";

// Sitio 100% estático: `npm run build` genera la carpeta `out/`,
// que es lo que se sube a Netlify (ver netlify.toml).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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

import basicSsl from "@vitejs/plugin-basic-ssl";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/**
 * `npm run dev`        http://localhost:5180 (localhost counts as a secure context,
 *                      so the microphone works without a certificate).
 * `npm run dev:phone`  `--mode phone --host`: serves on the local network over HTTPS
 *                      with a self-signed certificate, because phone browsers only
 *                      expose `navigator.mediaDevices` to secure origins.
 */
export default defineConfig(({ mode }) => {
  const phone = mode === "phone";
  // Opt in with --mode character-pilot. Keep the existing photos map, voices and
  // office scene. Neither the portrait files nor their CSS ship in normal builds.
  const studio = fileURLToPath(new URL("./src/features/studio/", import.meta.url)).replaceAll(
    "\\",
    "/",
  );

  return {
    resolve: {
      alias:
        mode === "character-pilot"
          ? [
              {
                find: /^\.\/(dana|marco|priya|ben)\.webp$/,
                replacement: studio + "portraits/$1.webp",
              },
              {
                find: /^\.\/(?:phone|thumb)\/(dana|marco|priya|ben)\.webp$/,
                replacement: studio + "portraits/$1.webp",
              },
              { find: "./features/studio/studio.css", replacement: studio + "character-pilot.css" },
            ]
          : [],
    },
    plugins: [react(), ...(phone ? [basicSsl()] : [])],
    css: {
      // An inline (empty) PostCSS config stops Vite from walking up the tree and
      // picking up the public site's postcss.config.cjs with its Tailwind plugin.
      // This app uses plain CSS and must build the same way outside this repository.
      postcss: { plugins: [] },
    },
    server: {
      port: 5180,
      strictPort: true,
    },
    preview: {
      port: 5181,
      strictPort: true,
    },
    build: {
      target: "es2022",
    },
    test: {
      environment: "node",
      include: ["src/**/*.test.ts"],
    },
  };
});

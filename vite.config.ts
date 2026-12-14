import inertia from "@inertiajs/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import laravel from "laravel-vite-plugin";
import { defineConfig, lazyPlugins } from "vite-plus";

// Coder preview URLs proxy each port through its own host, so assets and HMR must point at the proxied Vite URL.
//
const appPreview = process.env.TODO_PREVIEW_URL;
const vitePreview = process.env.TODO_VITE_URL;
const remote = appPreview && vitePreview ? new URL(vitePreview) : undefined;

export default defineConfig({
  lint: {
    ignorePatterns: ["public/**", "bootstrap/ssr/**", "storage/**"],
    options: { denyWarnings: true, typeAware: true, typeCheck: true },
  },
  fmt: {
    printWidth: 120,
    tabWidth: 4,
    singleQuote: true,
    ignorePatterns: ["**/*.md", "resources/views/**"],
  },
  plugins: lazyPlugins(() => [
    laravel({
      input: ["resources/css/app.css", "resources/js/app.tsx"],
      refresh: false,
      detectTls: false,
    }),
    inertia(),
    react(),
    tailwindcss(),
  ]),
  server: {
    host: remote ? "127.0.0.1" : "localhost",
    watch: { ignored: ["**/storage/**"] },

    ...(remote && appPreview
      ? {
          port: 5173,
          strictPort: true,
          origin: remote.origin,
          allowedHosts: [remote.hostname],
          cors: {
            origin: [new URL(appPreview).origin],
          },
          ws: {
            host: remote.hostname,
            protocol: remote.protocol === "https:" ? "wss" : "ws",
            clientPort: Number(
              remote.port || (remote.protocol === "https:" ? 443 : 80),
            ),
          },
        }
      : {}),
  },
});

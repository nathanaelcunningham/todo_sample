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

const previewUrl = process.env.VSCODE_PROXY_URI?.replace("{{port}}", "5173");
const previewHost = previewUrl ? new URL(previewUrl) : undefined;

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
    host: "localhost",
    allowedHosts: [".preview.cube.lan"],
    cors: {
      origin: /^https?:\/\/(localhost(:\d+)?|[\w-]+\.preview\.cube\.lan)$/,
    },
    ...(previewHost && {
      origin: previewHost.origin,
      hmr: {
        host: previewHost.hostname,
        protocol: previewHost.protocol === "https:" ? "wss" : "ws",
        clientPort: previewHost.port
          ? Number(previewHost.port)
          : previewHost.protocol === "https:"
            ? 443
            : 80,
      },
    }),
    watch: { ignored: ["**/storage/**"] },
  },
});

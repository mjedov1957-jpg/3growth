import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig(({ command, mode }) => {
  const firebaseRequested =
    mode === "firebase" || (mode !== "cloudflare" && Boolean(process.env["FIREBASE_APP_HOSTING"]));
  const preset =
    process.env["NITRO_PRESET"] ??
    (firebaseRequested ? "firebase_app_hosting" : "cloudflare-module");

  return {
    plugins: [
      tailwindcss(),
      tanstackStart({
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
        server: { entry: "server" },
      }),
      ...(command === "build" ? [nitro({ preset })] : []),
      react(),
    ],
    resolve: { tsconfigPaths: true },
  };
});

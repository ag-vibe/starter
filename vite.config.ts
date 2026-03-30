import { defineConfig } from "vite-plus";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

const generatedIgnorePatterns = [
  ".agents/**",
  ".output/**",
  ".tanstack/**",
  "src/api-gen/**",
  "src/routeTree.gen.ts",
];

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  resolve: {
    tsconfigPaths: true,
  },
  lint: {
    ignorePatterns: generatedIgnorePatterns,
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {
    ignorePatterns: generatedIgnorePatterns,
  },
  plugins: [
    nitro({ rollupConfig: { external: [/^@sentry\//] } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
});

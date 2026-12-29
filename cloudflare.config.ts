import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "farshore-web",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-28",
    observability: { enabled: true },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: bindings.kv({ id: "d3c73b29847347f7ab5ac3e5329e3dd0" }),
      // Read at runtime by src/lib/admin/api.ts; next.config.ts rewrites read it at build time.
      API_ORIGIN: bindings.text("https://farshore-api.onrender.com"),
    },
  }),
});

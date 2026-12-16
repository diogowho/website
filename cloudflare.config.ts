import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "website",
    compatibilityDate: "2026-09-23",
    workersDev: false,
    previewUrls: false,
    domains: ["diogocastro.net", "www.diogocastro.net"],
  },
});

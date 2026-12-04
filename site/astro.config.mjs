import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://fatmii.com",
  server: { port: 4399, host: "127.0.0.1" },
  devToolbar: { enabled: false },
});

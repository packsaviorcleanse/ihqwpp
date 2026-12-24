// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "vitest/config";

const zones = ["UTC", "Europe/Madrid"];

export default defineConfig({
  test: {
    projects: zones.map((TZ) => ({
      test: { name: TZ, include: ["test/**/*.test.ts"], env: { TZ } },
    })),
  },
});

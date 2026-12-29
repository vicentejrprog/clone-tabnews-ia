import { defineConfig } from "vitest/config";

// Os testes usam o mesmo banco local do desenvolvimento.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    globalSetup: "./tests/servidor.js",
    // A home pode levar até 5s esperando a API do TabNews.
    testTimeout: 15_000,
  },
});

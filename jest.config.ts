import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  rootDir: "./src",
  testMatch: ["**/__tests__/**/*.test.ts"],
  setupFiles: ["dotenv/config"],
  clearMocks: true,
  globals: {
    "ts-jest": {
      tsconfig: {
        strict: true,
      },
    },
  },
};

export default config;

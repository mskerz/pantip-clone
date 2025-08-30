import type { Config } from "jest";

const config: Config = {
  // your Jest configuration options
  preset: "ts-jest",
   testEnvironment: "jest-environment-jsdom", 
  transform: {
    "^.+\\.(ts|tsx)$": "ts-jest",
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
};

export default config;

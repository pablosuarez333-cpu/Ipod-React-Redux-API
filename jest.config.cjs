module.exports = {
  testEnvironment: "jsdom",

  roots: ["<rootDir>/src"],

  testMatch: [
    "**/test/**/*.test.js",
    "**/test/**/*.test.jsx",
  ],

  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },

  setupFilesAfterEnv: [
    "<rootDir>/src/test/setupTests.js",
  ],

  moduleFileExtensions: [
    "js",
    "jsx",
    "json",
  ],

  collectCoverageFrom: [
    "src/components/**/*.{js,jsx}",
    "src/pages/**/*.{js,jsx}",
    "src/state/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/theme/**",
  ],

  coverageDirectory: "coverage",

  coverageReporters: [
    "text",
    "text-summary",
    "html",
  ],

  coverageThreshold: {
    global: {
      lines: 80,
      functions: 80,
      statements: 80,
      branches: 75,
    },
  },

  clearMocks: true,
  restoreMocks: true,

  testPathIgnorePatterns: [
    "/node_modules/",
  ],
};
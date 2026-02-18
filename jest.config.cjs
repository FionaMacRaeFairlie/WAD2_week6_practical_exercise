module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/?(*.)+(spec|test).[jt]s?(x)',
    '**/?(*.)+(spec|test).mjs'
  ],
  transform: {},
  coverageThreshold: {
    global: { lines: 80, statements: 80, functions: 80, branches: 60 }
  }
};

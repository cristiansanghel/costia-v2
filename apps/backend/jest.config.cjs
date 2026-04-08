module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src/test'],
  setupFiles: ['<rootDir>/src/test/setup.ts'],
  moduleNameMapper: {
    '^@costia/types$': '<rootDir>/../../packages/types/src/index.ts',
    '^@costia/core$': '<rootDir>/../../packages/core/src/index.ts',
    '^@costia/utils$': '<rootDir>/../../packages/utils/src/index.ts'
  }
};

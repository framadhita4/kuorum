/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'jsdom',
  rootDir: '.',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.(test|spec).(ts|tsx)', '**/*.(test|spec).(ts|tsx)'],
  setupFilesAfterEnv: ['<rootDir>/src/test/jest.setup.ts'],
  moduleNameMapper: {
    '^#/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': '<rootDir>/src/test/__mocks__/styleMock.ts',
    '^react-markdown$': '<rootDir>/src/test/__mocks__/reactMarkdownMock.tsx',
    '^remark-gfm$': '<rootDir>/src/test/__mocks__/remarkGfmMock.ts',
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: '<rootDir>/tsconfig.jest.json',
      },
    ],
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/main.tsx',
    '!src/routes/__root.tsx',
    '!src/routes/index.tsx',
    '!src/routes/chat/**',
    '!src/test/**',
  ],
}

export default config

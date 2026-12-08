module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['jest-extended'],
  moduleDirectories: ['node_modules', 'src'],
  roots: ['<rootDir>/src'],
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
};

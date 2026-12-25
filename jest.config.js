const nextJest = require('next/jest')

const createJestConfig = nextJest({
    dir: './'
})

const customJestConfig = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    moduleNameMapper: {
        '^next/link$': '<rootDir>/tests/mocks/next-link.js'
    },
    testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/.next/']
}

module.exports = createJestConfig(customJestConfig)

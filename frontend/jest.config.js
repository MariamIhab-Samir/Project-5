module.exports={
    testEnvironment: 'jsdom',
    transform:{
        '^.+\\.(js|jsx|ts|tsx)$':'babel-jest',
    },
    transformIgnorePatterns:[
        //"[/\\\\]node_modules[/\\\\](?!rettime|msw).+\\.(js|jsx|mjs|ts|tsx)$"
        "/node_modules/(?!rettime/)",
        "/node_modules/(?!msw)"
    ],
    moduleNameMapper: {
    '^msw$': '<rootDir>/node_modules/msw',
    '^msw/node$': '<rootDir>/node_modules/msw/node'
  },
};
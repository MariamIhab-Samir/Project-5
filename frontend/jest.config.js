module.exports={
    testEnvironment: 'jsdom',
    transform:{
        '^.+\\.(js|jsx|ts|tsx)$':'babel-jest',
    },
    transformIgnorePatterns:[
        //"[/\\\\]node_modules[/\\\\](?!rettime|msw).+\\.(js|jsx|mjs|ts|tsx)$"
        "/node_modules/(?!rettime/)",
        "/node_modules/(?!msw)",
        'node_modules/(?!(msw|rettime|@mswjs)/)'
    ],
    
    moduleNameMapper: {
    '^msw$': '<rootDir>/node_modules/msw',
    '^msw/node$': '<rootDir>/node_modules/msw/node'
  },

    setupFilesAfterEach: undefined, // ignore if not present
    setupFiles: ['<rootDir>/jest.setup.js']
};
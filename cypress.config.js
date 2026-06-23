const { defineConfig } = require("cypress");

module.exports = defineConfig({
  
  video: true,
  videosFolder: "cypress/videos",
  videoCompression: 32,
  trashAssetsBeforeRuns: true,

  e2e: {
    viewportWidth: 1920,
    viewportHeight: 1080,
    watchForFileChanges: false,
    specPattern: "cypress/e2e/**/*.feature",
    baseUrl: "https://projeto-front-automacao.vercel.app/", 

    setupNodeEvents(on, config) {
      const cucumber = require('cypress-cucumber-preprocessor').default;
      on('file:preprocessor', cucumber());

      on('task', {
        
      });
      return config;
    },
  },
});  

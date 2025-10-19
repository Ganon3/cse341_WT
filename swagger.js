const path = require('path');

const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Water Tower API',
    description: 'API documentation for the Water Tower project'
  },
  host: `localhost:3000`,
};

const outputFile = './swagger-output.json';
const routes = ['routes/index.js'];

// Run "node swagger.js" to generate the swagger-output.json file
// Then run "npm start" to start the server and access the documentation at http://localhost:3000/api-docs

swaggerAutogen(outputFile, routes, doc);
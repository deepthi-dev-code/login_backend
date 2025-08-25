// src/swagger.ts
import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My API with TypeScript + PostgreSQL',
      version: '1.0.0',
      description: 'API documentation using Swagger UI',
    },
  },
  apis: ["./src/**/*.ts", "./dist/**/*.js"], // include both TS and compiled JS
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;

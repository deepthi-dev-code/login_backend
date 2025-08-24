// src/swagger.ts
import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'My API with TypeScript + MySQL',
            version: '1.0.0',
            description: 'API documentation using Swagger UI',
        },
    },
apis: ["./src/**/*.ts", "./dist/**/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec
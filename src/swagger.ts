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
    apis: ['./src/index.ts'], // <-- Path to the files with API docs
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec
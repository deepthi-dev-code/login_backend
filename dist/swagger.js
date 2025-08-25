"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/swagger.ts
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const options = {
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
const swaggerSpec = (0, swagger_jsdoc_1.default)(options);
exports.default = swaggerSpec;

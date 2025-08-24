"use strict";
// import { Pool } from "pg";
// import dotenv from "dotenv";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// dotenv.config();
// const pool = new Pool({
//   host: process.env.DB_HOST,       // e.g., "localhost" or Render DB host
//   user: process.env.DB_USER,       // your DB username
//   password: process.env.DB_PASSWORD, // your DB password
//   database: process.env.DB_NAME,   // your DB name
//   port: Number(process.env.DB_PORT) || 5432, // default Postgres port
//   ssl: { rejectUnauthorized: false } // needed for hosted DBs like Render
// });
// export default pool;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL, // your Postgres URL
    ssl: { rejectUnauthorized: false }, // needed for Render / hosted DB
});
exports.default = pool;

// import { Pool } from "pg";
// import dotenv from "dotenv";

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
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // your Postgres URL
  ssl: { rejectUnauthorized: false },        // needed for Render / hosted DB
});

export default pool;

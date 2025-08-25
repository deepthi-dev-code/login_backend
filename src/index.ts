import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /:
 *   get:
 *     summary: Test backend
 *     responses:
 *       200:
 *         description: Backend is running
 */
app.get("/", (req: Request, res: Response) => {
  res.send("Backend (TypeScript + PostgreSQL) is running 🚀");
});

/**
 * @swagger
 * /db-test:
 *   get:
 *     summary: Test database connection
 *     responses:
 *       200:
 *         description: Database connection successful
 */
app.get("/db-test", async (req: Request, res: Response) => {
  try {
    const { rows } = await pool.query("SELECT 1 + 1 AS result");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database connection failed" });
  }
});

/**
 * @swagger
 * tags:
 *   name: users
 *   description: users management
 */

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new users
 *     tags: [users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: users created successfully
 */
app.post("/api/users", async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    // Check if user with same name or email exists
    const existing = await pool.query(
      "SELECT * FROM users WHERE name = $1 OR email = $2",
      [name, email]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({ message: "Name or email already exists" });
    }


    // Insert user
    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, created_at",
      [name, email, password]
    );

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: result.rows[0].id,
        name,
        email,
        created_at: result.rows[0].created_at,
      },
    });
  } catch (err) {
    console.error("❌ Error inserting users:", err);
    res.status(500).json({ error: "Server error" });
  }
});
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [users]
 *     responses:
 *       200:
 *         description: List of users
 */
app.get("/api/users", async (req: Request, res: Response) => {
  try {
    const { rows } = await pool.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching users:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get users by ID
 *     tags: [users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: users ID
 *     responses:
 *       200:
 *         description: users object
 *       404:
 *         description: users not found
 */
app.get("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "users not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ Error fetching users by ID:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Login users
 *     tags: [users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
app.post("/api/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { rows } = await pool.query(
      "SELECT * FROM users WHERE email = $1 AND password = $2",
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password ❌" });
    }

    res.status(200).json({ message: "Login successful ✅", users: rows[0] });
  } catch (err) {
    console.error("Error during login:", err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
});

// app.js
import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { getPool } from "./config/db.js";

dotenv.config();
const app = express();

// --- tiny request logger (no extra deps)
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

// Health check
app.get("/", (_req, res) => res.json({ status: "ok", service: "node-mysql-crud" }));

// 🔎 DB sanity route (TEMPORARY) — helps confirm DB + row count
app.get("/api/debug/db", async (_req, res, next) => {
  try {
    const pool = await getPool();
    const [[db]] = await pool.query("SELECT DATABASE() AS db");
    const [[cnt]] = await pool.query("SELECT COUNT(*) AS n FROM users");
    res.json({ database: db.db, users_in_table: cnt.n });
  } catch (e) {
    next(e);
  }
});

// API routes
app.use("/api", userRoutes);

// 404
app.use((req, res) => res.status(404).json({ message: "Not Found" }));

// Central error handler (validation + DB errors)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

// Start after verifying DB connection
getPool()
  .then(async (pool) => {
    // Log which DB we’re connected to at startup
    const [[db]] = await pool.query("SELECT DATABASE() AS db");
    console.log("✅ MySQL connected to DB:", db.db);
    app.listen(PORT, () => console.log(`⚡ Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("DB connect failed:", err);
    process.exit(1);
  });

// Optional: catch unhandled rejections so server doesn’t silently die
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
});
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});

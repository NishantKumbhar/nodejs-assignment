// models/userModel.js
import { getPool } from "../config/db.js";

export async function createUser({ name, email }) {
  const pool = await getPool();
  const [result] = await pool.execute(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email]
  );
  const id = result.insertId;
  const [rows] = await pool.execute(
    "SELECT id, name, email, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
}

export async function getAllUsers() {
  const pool = await getPool();
  const [rows] = await pool.execute(
    "SELECT id, name, email, created_at FROM users ORDER BY id DESC"
  );
  return rows;
}

export async function getUserById(id) {
  const pool = await getPool();
  const [rows] = await pool.execute(
    "SELECT id, name, email, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0] || null;
}

export async function updateUserById(id, { name, email }) {
  const pool = await getPool();
  await pool.execute(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id]
  );
  const [rows] = await pool.execute(
    "SELECT id, name, email, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0] || null;
}

export async function deleteUserById(id) {
  const pool = await getPool();
  const [result] = await pool.execute("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
}

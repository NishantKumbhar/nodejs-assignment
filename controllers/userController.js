// controllers/userController.js
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById
} from "../models/userModel.js";

/**
 * POST /api/users
 * Body: { name: string, email: string }
 */
export async function postUser(req, res, next) {
  try {
    console.log("📥 POST /users body:", req.body);

    const { name, email } = req.body || {};
    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(422).json({ message: "name is required" });
    }
    if (!email || typeof email !== "string" || !email.trim()) {
      return res.status(422).json({ message: "email is required" });
    }

    const user = await createUser({ name: name.trim(), email: email.trim() });
    console.log("✅ Created user:", user);
    if (!user) {
      return res.status(500).json({ message: "Insert failed (no row returned)" });
    }
    return res.status(201).json(user);
  } catch (err) {
    console.error("❌ postUser error:", err);
    next(err);
  }
}

/**
 * GET /api/users
 */
export async function listUsers(_req, res, next) {
  try {
    const users = await getAllUsers();
    console.log(`📤 GET /users -> ${users.length} row(s)`);
    return res.json(users);
  } catch (err) {
    console.error("❌ listUsers error:", err);
    next(err);
  }
}

/**
 * GET /api/users/:id
 */
export async function getUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "id must be a positive integer" });
    }

    const user = await getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  } catch (err) {
    console.error("❌ getUser error:", err);
    next(err);
  }
}

/**
 * PUT /api/users/:id
 * Body: { name?: string, email?: string }
 */
export async function putUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "id must be a positive integer" });
    }

    const existing = await getUserById(id);
    if (!existing) return res.status(404).json({ message: "User not found" });

    // must provide at least one field to update
    const hasAny = typeof req.body?.name === "string" || typeof req.body?.email === "string";
    if (!hasAny) {
      return res.status(422).json({ message: "Provide name and/or email to update" });
    }

    const name = typeof req.body.name === "string" && req.body.name.trim()
      ? req.body.name.trim()
      : existing.name;
    const email = typeof req.body.email === "string" && req.body.email.trim()
      ? req.body.email.trim()
      : existing.email;

    const updated = await updateUserById(id, { name, email });
    console.log("✏️  Updated user:", updated);
    return res.json(updated);
  } catch (err) {
    console.error("❌ putUser error:", err);
    next(err);
  }
}

/**
 * DELETE /api/users/:id
 */
export async function removeUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "id must be a positive integer" });
    }

    const ok = await deleteUserById(id);
    console.log(`🗑️  DELETE /users/${id} ->`, ok ? "deleted" : "not found");
    if (!ok) return res.status(404).json({ message: "User not found" });
    return res.status(204).send();
  } catch (err) {
    console.error("❌ removeUser error:", err);
    next(err);
  }
}

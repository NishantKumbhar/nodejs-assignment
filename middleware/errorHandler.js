// middleware/errorHandler.js
import { validationResult } from "express-validator";

export function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(422).json({
    message: "Validation failed",
    errors: errors.array().map(e => ({ field: e.path, msg: e.msg }))
  });
}

export function errorHandler(err, _req, res, _next) {
  // MySQL duplicate key
  if (err && (err.code === "ER_DUP_ENTRY" || err.errno === 1062)) {
    return res.status(409).json({ message: "Email already exists" });
  }
  console.error("Unhandled error:", err);
  return res.status(500).json({ message: "Internal Server Error" });
}

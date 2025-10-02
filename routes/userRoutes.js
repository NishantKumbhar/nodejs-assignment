// routes/userRoutes.js
import { Router } from "express";
import {
  postUser,
  listUsers,
  getUser,
  putUser,
  removeUser
} from "../controllers/userController.js";
import { validateRequest } from "../middleware/errorHandler.js";
import {
  createUserRules,
  updateUserRules,
  idParamRule
} from "../validators/userValidators.js";

const router = Router();

// CREATE
router.post("/users", createUserRules, validateRequest, (req, res, next) => {
  console.log("➡️ POST /api/users");
  return postUser(req, res, next);
});

// READ (all)
router.get("/users", (req, res, next) => {
  console.log("➡️ GET /api/users");
  return listUsers(req, res, next);
});

// READ (by id)
router.get("/users/:id", idParamRule, validateRequest, (req, res, next) => {
  console.log(`➡️ GET /api/users/${req.params.id}`);
  return getUser(req, res, next);
});

// UPDATE
router.put("/users/:id", updateUserRules, validateRequest, (req, res, next) => {
  console.log(`➡️ PUT /api/users/${req.params.id}`);
  return putUser(req, res, next);
});

// DELETE
router.delete("/users/:id", idParamRule, validateRequest, (req, res, next) => {
  console.log(`➡️ DELETE /api/users/${req.params.id}`);
  return removeUser(req, res, next);
});

export default router;

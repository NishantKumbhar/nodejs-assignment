// validators/userValidators.js
import { body, param } from "express-validator";

// Rules for creating a new user
export const createUserRules = [
  body("name")
    .exists().withMessage("name field is missing")
    .bail() // stop running further validators if it fails
    .trim()
    .notEmpty().withMessage("name is required")
    .isLength({ max: 255 }).withMessage("name must be <= 255 chars"),

  body("email")
    .exists().withMessage("email field is missing")
    .bail()
    .trim()
    .notEmpty().withMessage("email is required")
    .isEmail().withMessage("email must be a valid email address")
    .isLength({ max: 255 }).withMessage("email must be <= 255 chars")
    .normalizeEmail()
];

// Rules for updating a user
export const updateUserRules = [
  param("id")
    .isInt({ gt: 0 }).withMessage("id must be a positive integer"),

  body("name")
    .optional()
    .trim()
    .notEmpty().withMessage("name cannot be empty if provided")
    .isLength({ max: 255 }).withMessage("name must be <= 255 chars"),

  body("email")
    .optional()
    .trim()
    .isEmail().withMessage("email must be valid if provided")
    .isLength({ max: 255 }).withMessage("email must be <= 255 chars")
    .normalizeEmail()
];

// Rules for any route that just needs :id
export const idParamRule = [
  param("id").isInt({ gt: 0 }).withMessage("id must be a positive integer")
];

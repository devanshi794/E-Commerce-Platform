import express from "express";

import {
  addCategory,
  getAllCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.post(
  "/add",
  authMiddleware,
  adminMiddleware,
  addCategory
);

router.get("/", getAllCategories);

router.get("/:id", getCategory);

router.put(
  "/update/:id",
  authMiddleware,
  adminMiddleware,
  updateCategory
);

router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteCategory
);

export default router;
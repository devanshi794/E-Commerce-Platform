import express from "express";

import {
    addProduct,
    getAllProducts,
    getProduct,
    updateProduct,
    deleteProduct,
    filterProducts,
    featuredProducts,
    relatedProducts
} from "../controllers/product.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.post(
    "/add",
    authMiddleware,
    adminMiddleware,
    upload.array("images", 10),
    addProduct
);

router.get("/", getAllProducts);

router.get("/filter", filterProducts);

router.get("/featured", featuredProducts);

router.get("/related/:id", relatedProducts);

router.get("/:id", getProduct);

router.put(
    "/update/:id",
    authMiddleware,
    adminMiddleware,
    upload.array("images", 10),
    updateProduct
);

router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteProduct
);

export default router;
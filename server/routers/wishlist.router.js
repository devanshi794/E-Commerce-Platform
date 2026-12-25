import express from "express";

import {
    addToWishlist,
    getWishlist,
    removeWishlistItem,
    clearWishlist
} from "../controllers/wishlist.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/add", authMiddleware, addToWishlist);

router.get("/", authMiddleware, getWishlist);

router.delete("/remove/:productId", authMiddleware, removeWishlistItem);

router.delete("/clear", authMiddleware, clearWishlist);

export default router;
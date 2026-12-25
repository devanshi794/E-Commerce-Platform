import express from "express";

import {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    clearCart
} from "../controllers/cart.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
    "/add",
    authMiddleware,
    addToCart
);

router.get(
    "/",
    authMiddleware,
    getCart
);

router.put(
    "/update/:productId",
    authMiddleware,
    updateCart
);

router.delete(
    "/remove/:productId",
    authMiddleware,
    removeFromCart
);

router.delete(
    "/clear",
    authMiddleware,
    clearCart
);

export default router;
import express from "express";

import {
    addReview,
    getAllReviews,
    getProductReviews,
    updateReview,
    deleteReview
} from "../controllers/review.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.post(
    "/add",
    authMiddleware,
    addReview
);

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    getAllReviews
);

router.get(
    "/product/:productId",
    getProductReviews
);

router.put(
    "/update/:id",
    authMiddleware,
    updateReview
);

router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteReview
);

export default router;


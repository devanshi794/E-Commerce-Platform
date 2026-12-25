import express from "express";

import {
    dashboard,
    getUsers,
    getOrders,
    lowStockProducts,
    deleteUser
} from "../controllers/admin.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    dashboard
);

router.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    getUsers
);

router.get(
    "/orders",
    authMiddleware,
    adminMiddleware,
    getOrders
);

router.get(
    "/low-stock",
    authMiddleware,
    adminMiddleware,
    lowStockProducts
);

router.delete(
    "/users/:id",
    authMiddleware,
    adminMiddleware,
    deleteUser
);

export default router;
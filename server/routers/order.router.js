import express from "express";

import {
    createRazorpayOrder,
    verifyPayment,
    placeOrder,
    getMyOrders,
    getOrder,
    getAllOrders,
    updateOrderStatus,
    cancelOrder,
    deleteOrder
} from "../controllers/order.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.post(
    "/create-razorpay-order",
    authMiddleware,
    createRazorpayOrder
);

router.post(
    "/verify-payment",
    authMiddleware,
    verifyPayment
);

router.post(
    "/place",
    authMiddleware,
    placeOrder
);

router.get(
    "/my-orders",
    authMiddleware,
    getMyOrders
);

router.get(
    "/:id",
    authMiddleware,
    getOrder
);

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    getAllOrders
);

router.put(
    "/status/:id",
    authMiddleware,
    adminMiddleware,
    updateOrderStatus
);

router.put(
    "/cancel/:id",
    authMiddleware,
    cancelOrder
);

router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteOrder
);

export default router;
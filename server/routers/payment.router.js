import express from "express";

import {
    makePayment,
    paymentStatus
} from "../controllers/payment.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/pay", authMiddleware, makePayment);

router.get("/status/:id", authMiddleware, paymentStatus);

export default router;
import express from "express";

import {
    register,
    login,
    logout,
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    refreshToken
} from "../controllers/auth.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/logout", logout);

router.get("/profile", authMiddleware, getProfile);

router.put("/update-profile", authMiddleware, updateProfile);

router.put("/change-password", authMiddleware, changePassword);

router.post("/forgot-password", forgotPassword);

router.put("/reset-password", resetPassword);

router.get("/refresh-token", refreshToken);

export default router;
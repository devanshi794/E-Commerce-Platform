import express from "express";
import authRouter from "./auth.router.js";
import adminRouter from "./admin.router.js";
import dashboardRouter from "./dashboard.router.js";
import categoryRouter from "./category.router.js";
import productRouter from "./product.router.js";
import cartRouter from "./cart.router.js";
import wishlistRouter from "./wishlist.router.js";
import orderRouter from "./order.router.js";
import paymentRouter from "./payment.router.js";
import reviewRouter from "./review.router.js";

const router = express.Router();

router.use("/auth", authRouter);

router.use("/admin", adminRouter);

router.use("/dashboard", dashboardRouter);

router.use("/category", categoryRouter);

router.use("/product", productRouter);

router.use("/cart", cartRouter);

router.use("/wishlist", wishlistRouter);

router.use("/order", orderRouter);

router.use("/payment", paymentRouter);

router.use("/review", reviewRouter);

export default router;
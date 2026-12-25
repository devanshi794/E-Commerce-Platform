import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import Razorpay from "razorpay";
import crypto from "crypto";

// ================= Razorpay Instance =================

const razorpay = new Razorpay({

    key_id: process.env.RAZORPAY_KEY_ID,

    key_secret: process.env.RAZORPAY_KEY_SECRET

});

// ================= Create Razorpay Order =================

export const createRazorpayOrder = async (req, res) => {

    try {

        const { amount } = req.body;

        const options = {

            amount: amount * 100,

            currency: "INR",

            receipt: "receipt_" + Date.now()

        };

        const order = await razorpay.orders.create(options);

        res.status(200).json({

            success: true,

            order

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= Place Order =================

export const placeOrder = async (req, res) => {

    try {

        const {

            shippingAddress,
            paymentMethod,
            totalAmount,
            discount,
            taxAmount,
            deliveryCharge,
            buyNowProduct,
            transactionId

        } = req.body;

        let items = [];

        let cart = null;

        // ================= BUY NOW =================

        if (buyNowProduct) {

            const product = await Product.findById(
                buyNowProduct._id
            );

            if (!product) {

                return res.status(404).json({

                    success: false,

                    message: "Product not found"

                });

            }

            if (product.stock < buyNowProduct.qty) {

                return res.status(400).json({

                    success: false,

                    message: `Only ${product.stock} item(s) available`

                });

            }

            items = [

                {

                    product: buyNowProduct._id,

                    title: buyNowProduct.title,

                    qty: buyNowProduct.qty,

                    price:
                        buyNowProduct.discountPrice > 0
                            ? buyNowProduct.discountPrice
                            : buyNowProduct.price,

                    image: buyNowProduct.images?.[0] || ""

                }

            ];

        }

        // ================= CART ORDER =================

        else {

            cart = await Cart.findOne({

                user: req.user.id

            }).populate("items.product");

            if (!cart || cart.items.length === 0) {

                return res.status(400).json({

                    success: false,

                    message: "Cart is empty"

                });

            }

            for (const cartItem of cart.items) {

                if (cartItem.product.stock < cartItem.qty) {

                    return res.status(400).json({

                        success: false,

                        message: `${cartItem.product.title} has only ${cartItem.product.stock} item(s) left`

                    });

                }

            }

            items = cart.items.map((item) => ({

                product: item.product._id,

                title: item.product.title,

                qty: item.qty,

                price: item.price,

                image: item.product.images?.[0] || ""

            }));

        }

        // ================= Reduce Stock =================

        for (const item of items) {

            const product = await Product.findById(item.product);

            product.stock -= item.qty;

            await product.save();

        }

        const order = await Order.create({

            user: req.user.id,

            items,

            shippingAddress,

            paymentMethod,

            paymentStatus:
                paymentMethod === "Online"
                    ? "Paid"
                    : "Pending",

            transactionId:
                paymentMethod === "Online"
                    ? transactionId || ""
                    : "",

            paymentDate:
                paymentMethod === "Online"
                    ? new Date()
                    : null,

            totalAmount,

            discount: discount || 0,

            taxAmount: taxAmount || 0,

            deliveryCharge: deliveryCharge || 0

        });

        if (cart) {

            cart.items = [];

            await cart.save();

        }

        res.status(201).json({

            success: true,

            message: "Order Placed Successfully",

            order

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};// ================= Verify Razorpay Payment =================

export const verifyPayment = async (req, res) => {

    try {

        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderData
        } = req.body;

        const body =
            razorpay_order_id +
            "|" +
            razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac(
                "sha256",
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(body.toString())
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {

            return res.status(400).json({

                success: false,

                message: "Payment Verification Failed"

            });

        }

        req.body = {
            ...orderData,
            transactionId: razorpay_payment_id
        };

        return placeOrder(req, res);
    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= Get My Orders =================

export const getMyOrders = async (req, res) => {

    try {

        const orders = await Order.find({

            user: req.user.id

        })

            .populate("items.product")

            .sort({

                createdAt: -1

            });

        res.status(200).json({

            success: true,

            orders

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= Get Single Order =================

export const getOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id)

            .populate("user", "name email")

            .populate("items.product");

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found"

            });

        }

        res.status(200).json({

            success: true,

            order

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};// ================= Get All Orders (Admin) =================

export const getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find()

            .populate("user", "name email")

            .populate("items.product")

            .sort({

                createdAt: -1

            });

        res.status(200).json({

            success: true,

            orders

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= Update Order Status =================

export const updateOrderStatus = async (req, res) => {

    try {

        const { orderStatus } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found"

            });

        }

        order.orderStatus = orderStatus;

        await order.save();

        res.status(200).json({

            success: true,

            message: "Order Status Updated Successfully",

            order

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= Cancel Order =================

export const cancelOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found"

            });

        }

        for (const item of order.items) {

            const product = await Product.findById(item.product);

            if (product) {

                product.stock += item.qty;

                await product.save();

            }

        }

        order.orderStatus = "Cancelled";

        await order.save();

        res.status(200).json({

            success: true,

            message: "Order Cancelled Successfully",

            order

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= Delete Order =================

export const deleteOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found"

            });

        }

        await Order.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,

            message: "Order Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
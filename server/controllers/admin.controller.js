import User from "../models/user.model.js";
import Product from "../models/product.model.js";
import Order from "../models/order.model.js";


// ================= Dashboard =================

export const dashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalProducts = await Product.countDocuments();

        const totalOrders = await Order.countDocuments();

        const revenue = await Order.aggregate([

            {
                $match: {
                    paymentStatus: "Paid"
                }
            },

            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$totalAmount"
                    }
                }
            }

        ]);

        res.status(200).json({

            success: true,

            dashboard: {

                totalUsers,
                totalProducts,
                totalOrders,
                totalRevenue: revenue.length ? revenue[0].totalRevenue : 0

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get All Users =================

export const getUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.status(200).json({

            success: true,
            users

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get All Orders =================

export const getOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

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


// ================= Low Stock Products =================

export const lowStockProducts = async (req, res) => {

    try {

        const products = await Product.find({

            stock: {
                $lte: 5
            }

        });

        res.status(200).json({

            success: true,
            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

export const deleteUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,
            message: "User deleted successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
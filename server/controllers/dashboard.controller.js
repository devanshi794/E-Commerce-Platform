import Product from "../models/product.model.js";
import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Category from "../models/category.model.js";

export const getDashboard = async (req, res) => {

    try {

        const totalProducts = await Product.countDocuments();

        const totalUsers = await User.countDocuments();

        const totalOrders = await Order.countDocuments();

        const totalCategories = await Category.countDocuments();

        res.status(200).json({

            success: true,

            totalProducts,

            totalUsers,

            totalOrders,

            totalCategories

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
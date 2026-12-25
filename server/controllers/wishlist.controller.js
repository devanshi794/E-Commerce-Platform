import Wishlist from "../models/wishlist.model.js";
import Product from "../models/product.model.js";


// ================= Add To Wishlist =================

export const addToWishlist = async (req, res) => {

    try {

        const { productId } = req.body;

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found"
            });

        }

        let wishlist = await Wishlist.findOne({ user: req.user.id });

        if (!wishlist) {

            wishlist = await Wishlist.create({
                user: req.user.id,
                products: []
            });

        }

        const exists = wishlist.products.includes(productId);

        if (exists) {

            return res.status(400).json({
                success: false,
                message: "Product already in wishlist"
            });

        }

        wishlist.products.push(productId);

        await wishlist.save();

        res.status(200).json({

            success: true,
            message: "Product Added To Wishlist",
            wishlist

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get Wishlist =================

export const getWishlist = async (req, res) => {

    try {

        const wishlist = await Wishlist.findOne({

            user: req.user.id

        }).populate("products");

        res.status(200).json({

            success: true,
            wishlist

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Remove Wishlist Item =================

export const removeWishlistItem = async (req, res) => {

    try {

        const { productId } = req.params;

        const wishlist = await Wishlist.findOne({

            user: req.user.id

        });

        if (!wishlist) {

            return res.status(404).json({

                success: false,
                message: "Wishlist not found"

            });

        }

        wishlist.products = wishlist.products.filter(

            item => item.toString() !== productId

        );

        await wishlist.save();

        res.status(200).json({

            success: true,
            message: "Product Removed Successfully",
            wishlist

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Clear Wishlist =================

export const clearWishlist = async (req, res) => {

    try {

        const wishlist = await Wishlist.findOne({

            user: req.user.id

        });

        if (!wishlist) {

            return res.status(404).json({

                success: false,
                message: "Wishlist not found"

            });

        }

        wishlist.products = [];

        await wishlist.save();

        res.status(200).json({

            success: true,
            message: "Wishlist Cleared Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
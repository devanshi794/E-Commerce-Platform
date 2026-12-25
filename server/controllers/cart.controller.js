import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";


// ================= Add To Cart =================

export const addToCart = async (req, res) => {

    try {

        const { productId, qty } = req.body;

        const userId = req.user.id;

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).json({

                success: false,
                message: "Product not found"

            });

        }

        // ===== Stock Check =====

        if (product.stock <= 0) {

            return res.status(400).json({

                success: false,
                message: "Product is out of stock"

            });

        }

        const requestedQty = qty || 1;

        if (requestedQty > product.stock) {

            return res.status(400).json({

                success: false,
                message: `Only ${product.stock} item(s) available`

            });

        }

        let cart = await Cart.findOne({

            user: userId

        });

        if (!cart) {

            cart = await Cart.create({

                user: userId,
                items: []

            });

        }

        const itemIndex = cart.items.findIndex(

            item => item.product.toString() === productId

        );

        if (itemIndex > -1) {

            const newQty = cart.items[itemIndex].qty + requestedQty;

            if (newQty > product.stock) {

                return res.status(400).json({

                    success: false,
                    message: `Only ${product.stock} item(s) available`

                });

            }

            cart.items[itemIndex].qty = newQty;

        }

        else {

            cart.items.push({

                product: product._id,
                qty: requestedQty,
                price: product.discountPrice > 0
                    ? product.discountPrice
                    : product.price

            });

        }

        await cart.save();

        res.status(200).json({

            success: true,
            message: "Product added to cart",
            cart

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get Cart =================

export const getCart = async (req, res) => {

    try {

        const cart = await Cart.findOne({

            user: req.user.id

        }).populate("items.product");

        if (!cart) {

            return res.status(200).json({

                success: true,
                items: []

            });

        }

        res.status(200).json({

            success: true,
            cart

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};// ================= Update Quantity =================

export const updateCart = async (req, res) => {

    try {

        const { qty } = req.body;

        const { productId } = req.params;

        const cart = await Cart.findOne({

            user: req.user.id

        });

        if (!cart) {

            return res.status(404).json({

                success: false,
                message: "Cart not found"

            });

        }

        const item = cart.items.find(

            item => item.product.toString() === productId

        );

        if (!item) {

            return res.status(404).json({

                success: false,
                message: "Product not found in cart"

            });

        }

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).json({

                success: false,
                message: "Product not found"

            });

        }

        if (product.stock <= 0) {

            return res.status(400).json({

                success: false,
                message: "Product is out of stock"

            });

        }

        if (qty > product.stock) {

            return res.status(400).json({

                success: false,
                message: `Only ${product.stock} item(s) available`

            });

        }

        item.qty = qty;

        await cart.save();

        res.status(200).json({

            success: true,
            message: "Cart updated",
            cart

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Remove Product =================

export const removeFromCart = async (req, res) => {

    try {

        const { productId } = req.params;

        const cart = await Cart.findOne({

            user: req.user.id

        });

        if (!cart) {

            return res.status(404).json({

                success: false,
                message: "Cart not found"

            });

        }

        cart.items = cart.items.filter(

            item => item.product.toString() !== productId

        );

        if (cart.items.length === 0) {

            await Cart.findByIdAndDelete(cart._id);

            return res.status(200).json({

                success: true,
                message: "Product removed from cart"

            });

        }

        await cart.save();

        res.status(200).json({

            success: true,
            message: "Product removed from cart"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Clear Cart =================

export const clearCart = async (req, res) => {

    try {

        await Cart.findOneAndUpdate(

            { user: req.user.id },

            { items: [] }

        );

        res.status(200).json({

            success: true,
            message: "Cart cleared"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
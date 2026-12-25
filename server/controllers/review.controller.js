import Review from "../models/review.model.js";
import Product from "../models/product.model.js";

// ================= Update Product Rating =================

const updateProductRating = async (productId) => {

    const reviews = await Review.find({
        product: productId,
        isApproved: true
    });

    const reviewCount = reviews.length;

    let ratings = 0;

    if (reviewCount > 0) {

        const totalRating = reviews.reduce((sum, review) => {

            return sum + review.rating;

        }, 0);

        ratings = totalRating / reviewCount;

    }

    await Product.findByIdAndUpdate(productId, {

        ratings,
        reviewCount

    });

};

// ================= Add Review =================

export const addReview = async (req, res) => {

    try {

        const { productId, rating, comment } = req.body;

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found"
            });

        }

        const alreadyReviewed = await Review.findOne({

            user: req.user.id,
            product: productId

        });

        if (alreadyReviewed) {

            return res.status(400).json({
                success: false,
                message: "You already reviewed this product"
            });

        }

        const review = await Review.create({

            user: req.user.id,
            product: productId,
            rating,
            comment,
            isApproved: true

        });

        await updateProductRating(productId);

        res.status(201).json({

            success: true,
            message: "Review Added Successfully",
            review

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Get Product Reviews =================

export const getProductReviews = async (req, res) => {

    try {

        const reviews = await Review.find({

            product: req.params.productId,
            isApproved: true

        })

            .populate("user", "name")

            .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,
            reviews

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Get All Reviews =================

export const getAllReviews = async (req, res) => {

    try {

        const reviews = await Review.find()

            .populate("user", "name email")

            .populate("product", "title")

            .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,
            reviews

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Update Review =================

export const updateReview = async (req, res) => {

    try {

        const { rating, comment } = req.body;

        const review = await Review.findById(req.params.id);

        if (!review) {

            return res.status(404).json({

                success: false,
                message: "Review not found"

            });

        }

        review.rating = rating;
        review.comment = comment;

        await review.save();

        await updateProductRating(review.product);

        res.status(200).json({

            success: true,
            message: "Review Updated Successfully",
            review

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Delete Review =================

export const deleteReview = async (req, res) => {

    try {

        const review = await Review.findById(req.params.id);

        if (!review) {

            return res.status(404).json({

                success: false,
                message: "Review not found"

            });

        }

        const productId = review.product;

        await Review.findByIdAndDelete(req.params.id);

        await updateProductRating(productId);

        res.status(200).json({

            success: true,
            message: "Review Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
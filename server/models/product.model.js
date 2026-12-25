import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    slug: {
        type: String,
        required: true,
        unique: true
    },

    description: {
        type: String,
        required: true
    },

    brand: {
        type: String,
        required: true
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    subCategory: {
        type: String,
        default: ""
    },

    price: {
        type: Number,
        required: true
    },

    discountPrice: {
        type: Number,
        default: 0
    },

    stock: {
        type: Number,
        required: true
    },

    sku: {
        type: String,
        default: ""
    },

    specifications: {
        type: String,
        default: ""
    },

    images: [
        {
            type: String
        }
    ],

    ratings: {
        type: Number,
        default: 0
    },

    reviewCount: {
        type: Number,
        default: 0
    },

    isFeatured: {
        type: Boolean,
        default: false
    },

    isActive: {
        type: Boolean,
        default: true
    },

    warranty: {
        type: String,
        default: ""
    }

}, {

    timestamps: true

});

const Product = mongoose.model("Product", productSchema);

export default Product;
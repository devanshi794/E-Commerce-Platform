import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [

        {

            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },

            title: {
                type: String,
                required: true
            },

            qty: {
                type: Number,
                required: true
            },

            price: {
                type: Number,
                required: true
            },

            image: {
                type: String,
                required: true
            }

        }

    ],

    shippingAddress: {

        fullName: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        address: {
            type: String,
            required: true
        },

        city: {
            type: String,
            required: true
        },

        state: {
            type: String,
            required: true
        },

        pincode: {
            type: String,
            required: true
        }

    },

    paymentMethod: {
        type: String,
        enum: ["COD", "Online"],
        default: "COD"
    },

    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Failed"],
        default: "Pending"
    },

    orderStatus: {
        type: String,
        enum: [
            "Placed",
            "Confirmed",
            "Shipped",
            "Out for Delivery",
            "Delivered",
            "Cancelled",
            "Returned"
        ],
        default: "Placed"
    },

    totalAmount: {
        type: Number,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    taxAmount: {
        type: Number,
        default: 0
    },

    deliveryCharge: {
        type: Number,
        default: 0
    },

    trackingId: {
        type: String,
        default: ""
    },

    transactionId: {
        type: String,
        default: ""
    },

    paymentDate: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

const Order = mongoose.model("Order", orderSchema);

export default Order;
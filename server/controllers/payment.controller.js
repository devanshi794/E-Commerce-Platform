import Order from "../models/order.model.js";


// ================= Dummy Payment =================

export const makePayment = async (req, res) => {

    try {

        const { orderId } = req.body;

        const order = await Order.findById(orderId);

        if (!order) {

            return res.status(404).json({

                success: false,
                message: "Order not found"

            });

        }

        order.paymentStatus = "Paid";

        await order.save();

        res.status(200).json({

            success: true,
            message: "Payment Successful",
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


// ================= Payment Status =================

export const paymentStatus = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,
                message: "Order not found"

            });

        }

        res.status(200).json({

            success: true,
            paymentStatus: order.paymentStatus

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
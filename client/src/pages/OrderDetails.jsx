import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const OrderDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getOrder();

    }, []);

    const getOrder = async () => {

        try {

            const res = await axiosInstance.get(`/order/${id}`);

            setOrder(res.data.order);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load order"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "Placed":
                return "secondary";

            case "Confirmed":
                return "primary";

            case "Shipped":
                return "info";

            case "Out for Delivery":
                return "warning";

            case "Delivered":
                return "success";

            case "Cancelled":
                return "danger";

            case "Returned":
                return "dark";

            default:
                return "secondary";

        }

    };

    const getPaymentBadge = (status) => {

        switch (status) {

            case "Paid":
                return "success";

            case "Pending":
                return "warning";

            case "Failed":
                return "danger";

            default:
                return "secondary";

        }

    };

    if (loading) {

        return (

            <div className="container py-5 text-center">

                <h4>Loading Order Details...</h4>

            </div>

        );

    }

    if (!order) {

        return (

            <div className="container py-5 text-center">

                <h3>Order Not Found</h3>

                <Link
                    to="/my-orders"
                    className="btn btn-warning mt-3"
                >

                    Back to My Orders

                </Link>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">

                Order Details

            </h2>

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-6">

                            <h6>Order ID</h6>

                            <p>{order._id}</p>

                        </div>

                        <div className="col-md-3">

                            <h6>Order Date</h6>

                            <p>

                                {new Date(order.createdAt).toLocaleDateString()}

                            </p>

                        </div>

                        <div className="col-md-3">

                            <h6>Status</h6>

                            <span
                                className={`badge bg-${getStatusBadge(order.orderStatus)}`}
                            >

                                {order.orderStatus}

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow-sm mb-4">

                <div className="card-header">

                    <h5 className="mb-0">

                        Ordered Products

                    </h5>

                </div>

                <div className="card-body">

                    {

                        order.items.map((item) => (

                            <div
                                key={item.product}
                                className="d-flex align-items-center mb-3 border-bottom pb-3"
                            >

                                <img
                                    src={`http://localhost:8080${item.image}`}
                                    alt={item.title}
                                    style={{
                                        width: "90px",
                                        height: "90px",
                                        objectFit: "cover",
                                        borderRadius: "8px"
                                    }}
                                />

                                <div className="ms-3 flex-grow-1">

                                    <h5>{item.title}</h5>

                                    <p className="mb-1">

                                        Qty : {item.qty}

                                    </p>

                                    <strong>

                                        ₹{item.price}

                                    </strong>

                                </div>

                                {

                                    order.orderStatus === "Delivered" && (

                                        <button
                                            className="btn btn-success"
                                            onClick={() => navigate(`/product/${item.product}`)}
                                        >

                                            Write Review

                                        </button>

                                    )

                                }

                            </div>

                        ))

                    }

                </div>

            </div>

            <div className="row">

                <div className="col-md-6">

                    <div className="card shadow-sm mb-4">

                        <div className="card-header">

                            <h5 className="mb-0">

                                Shipping Address

                            </h5>

                        </div>

                        <div className="card-body">

                            <p><strong>{order.shippingAddress.fullName}</strong></p>

                            <p>{order.shippingAddress.phone}</p>

                            <p>{order.shippingAddress.address}</p>

                            <p>

                                {order.shippingAddress.city},{" "}

                                {order.shippingAddress.state}

                            </p>

                            <p>{order.shippingAddress.pincode}</p>

                        </div>

                    </div>

                </div>

                <div className="col-md-6">

                    <div className="card shadow-sm mb-4">

                        <div className="card-header">

                            <h5 className="mb-0">

                                Payment Details

                            </h5>

                        </div>

                        <div className="card-body">

                            <p>

                                <strong>Method :</strong>{" "}

                                {order.paymentMethod}

                            </p>

                            <p>

                                <strong>Payment Status :</strong>{" "}

                                <span
                                    className={`badge bg-${getPaymentBadge(order.paymentStatus)}`}
                                >

                                    {order.paymentStatus}

                                </span>

                            </p>

                            <p>

                                <strong>Tracking ID :</strong>{" "}

                                {order.trackingId || "Not Available"}

                            </p>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow-sm mb-4">

                <div className="card-header">

                    <h5 className="mb-0">

                        Price Summary

                    </h5>

                </div>

                <div className="card-body">

                    <div className="d-flex justify-content-between">

                        <span>Discount</span>

                        <span>₹{order.discount}</span>

                    </div>

                    <div className="d-flex justify-content-between">

                        <span>Tax</span>

                        <span>₹{order.taxAmount}</span>

                    </div>

                    <div className="d-flex justify-content-between">

                        <span>Delivery Charge</span>

                        <span>₹{order.deliveryCharge}</span>

                    </div>

                    <hr />

                    <div className="d-flex justify-content-between fw-bold fs-5">

                        <span>Total Amount</span>

                        <span>₹{order.totalAmount}</span>

                    </div>

                </div>

            </div>

            <div className="d-flex gap-3">

                <Link
                    to="/my-orders"
                    className="btn btn-secondary"
                >

                    Back to Orders

                </Link>

                <Link
                    to="/"
                    className="btn btn-warning fw-bold"
                >

                    Continue Shopping

                </Link>

            </div>

        </div>

    );

};

export default OrderDetails;
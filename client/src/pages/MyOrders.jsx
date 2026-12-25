import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const MyOrders = () => {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getOrders();

    }, []);

    const getOrders = async () => {

        try {

            const res = await axiosInstance.get("/order/my-orders");

            setOrders(res.data.orders);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load orders"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const cancelOrder = async (id) => {

        try {

            const res = await axiosInstance.put(`/order/cancel/${id}`);

            toast.success(res.data.message);

            getOrders();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to cancel order"

            );

        }

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "Placed":
                return "#6c757d";

            case "Confirmed":
                return "#0d6efd";

            case "Shipped":
                return "#0dcaf0";

            case "Out for Delivery":
                return "#ffc107";

            case "Delivered":
                return "#198754";

            case "Cancelled":
                return "#dc3545";

            case "Returned":
                return "#212529";

            default:
                return "#6c757d";

        }

    };

    const getPaymentBadge = (status) => {

        switch (status) {

            case "Paid":
                return "#198754";

            case "Pending":
                return "#ffc107";

            case "Failed":
                return "#dc3545";

            default:
                return "#6c757d";

        }

    };

    if (loading) {

        return (

            <div className="container py-5 text-center">

                <h4>Loading Orders...</h4>

            </div>

        );

    }

    return (

        <div
            className="container py-5"
            style={{
                maxWidth: "1250px"
            }}
        >

            <div className="d-flex justify-content-between align-items-center mb-5">

                <div>

                    <h2
                        className="fw-bold"
                        style={{
                            fontSize: "34px"
                        }}
                    >
                        My Orders
                    </h2>

                    <p
                        className="text-muted mb-0"
                        style={{
                            fontSize: "17px"
                        }}
                    >
                        Track and manage all your orders
                    </p>

                </div>

                <div
                    style={{
                        background: "#d99009",
                        color: "#fff",
                        padding: "10px 22px",
                        borderRadius: "30px",
                        fontWeight: "600"
                    }}
                >
                    {orders.length} Orders
                </div>

            </div>

            {

                orders.length === 0 ? (

                    <div
                        className="card shadow-sm border-0 text-center py-5"
                        style={{
                            borderRadius: "15px"
                        }}
                    >

                        <h4 className="fw-bold">
                            No Orders Yet
                        </h4>

                        <p className="text-muted">
                            Start shopping to see your orders here.
                        </p>

                        <div className="mt-3">

                            <Link
                                to="/"
                                className="btn fw-bold"
                                style={{
                                    background: "#d99009",
                                    color: "#fff",
                                    borderRadius: "8px",
                                    padding: "10px 28px"
                                }}
                            >
                                Continue Shopping
                            </Link>

                        </div>

                    </div>

                ) : (

                    orders.map((order) => (
                        <div
                            key={order._id}
                            className="card border-0 shadow-sm mb-4"
                            style={{
                                borderRadius: "16px"
                            }}
                        >

                            <div className="card-body p-3">

                                <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

                                    <div>

                                        <h6 className="text-muted mb-1">
                                            Order ID
                                        </h6>

                                        <h5 className="fw-bold">
                                            #{order._id.slice(-8).toUpperCase()}
                                        </h5>

                                        <small className="text-muted">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </small>

                                    </div>

                                    <span
                                        className="badge"
                                        style={{
                                            background: getStatusBadge(order.orderStatus),
                                            color: "#fff",
                                            padding: "8px 18px",
                                            borderRadius: "25px",
                                            fontSize: "14px"
                                        }}
                                    >
                                        {order.orderStatus}
                                    </span>

                                </div>

                                <hr />

                                {

                                    order.items.map((item) => (

                                        <div
                                            key={item.product}
                                            className="d-flex align-items-center py-3 border-bottom"
                                        >

                                            <img
                                                src={`http://localhost:8080${item.image}`}
                                                alt={item.title}
                                                style={{
                                                    width: "100px",
                                                    height: "100px",
                                                    objectFit: "cover",
                                                    borderRadius: "10px"
                                                }}
                                            />

                                            <div className="ms-4 flex-grow-1">

                                                <h5 className="fw-bold mb-2">
                                                    {item.title}
                                                </h5>

                                                <p className="mb-1 text-muted">
                                                    Quantity : {item.qty}
                                                </p>

                                                <h5
                                                    style={{
                                                        color: "#d99009",
                                                        fontWeight: "700"
                                                    }}
                                                >
                                                    ₹{item.price}
                                                </h5>

                                            </div>

                                        </div>

                                    ))

                                }

                                <div className="row mt-4 text-center">

                                    <div className="col-md-4 mb-3">

                                        <h6 className="text-muted">
                                            Total Amount
                                        </h6>

                                        <h4
                                            style={{
                                                color: "#d99009",
                                                fontWeight: "700"
                                            }}
                                        >
                                            ₹{order.totalAmount}
                                        </h4>

                                    </div>

                                    <div className="col-md-4 mb-3">

                                        <h6 className="text-muted">
                                            Payment Method
                                        </h6>

                                        <h5 className="fw-bold">
                                            {order.paymentMethod}
                                        </h5>

                                    </div>

                                    <div className="col-md-4 mb-3">

                                        <h6 className="text-muted">
                                            Payment Status
                                        </h6>

                                        <span
                                            className="badge"
                                            style={{
                                                background: getPaymentBadge(order.paymentStatus),
                                                color: "#fff",
                                                padding: "8px 18px",
                                                borderRadius: "25px",
                                                fontSize: "14px"
                                            }}
                                        >
                                            {order.paymentStatus}
                                        </span>

                                    </div>

                                </div>

                                <div className="mt-4 d-flex gap-3 flex-wrap">

                                    <Link
                                        to={`/order-details/${order._id}`}
                                        className="btn fw-bold"
                                        style={{
                                            background: "#d99009",
                                            color: "#fff",
                                            borderRadius: "8px",
                                            padding: "10px 22px"
                                        }}
                                    >
                                        View Details
                                    </Link>

                                    {
                                        (order.orderStatus === "Placed" ||
                                            order.orderStatus === "Confirmed") && (

                                            <button
                                                className="btn btn-danger fw-bold"
                                                onClick={() => cancelOrder(order._id)}
                                                style={{
                                                    borderRadius: "8px",
                                                    padding: "10px 22px"
                                                }}
                                            >
                                                Cancel Order
                                            </button>

                                        )
                                    }

                                    {

                                        order.orderStatus === "Delivered" &&

                                        order.items.map((item) => (

                                            <button
                                                key={item.product}
                                                className="btn btn-success fw-bold"
                                                onClick={() => {
                                                    const productId =
                                                        typeof item.product === "object"
                                                            ? item.product._id
                                                            : item.product;

                                                    console.log("Product ID:", productId);

                                                    navigate(`/product/${productId}`);
                                                }}
                                            >
                                                Write Review
                                            </button>

                                        ))

                                    }

                                </div>

                            </div>

                        </div>

                    ))

                )

            }

        </div>

    );

};

export default MyOrders;
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const OrderDetails = () => {

    const { id } = useParams();

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(true);

    const [status, setStatus] = useState("");

    useEffect(() => {

        getOrder();

    }, []);

    const getOrder = async () => {

        try {

            const res = await axiosInstance.get(`/order/${id}`);

            setOrder(res.data.order);

            setStatus(res.data.order.orderStatus);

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

    const updateStatus = async () => {

        try {

            const res = await axiosInstance.put(

                `/order/status/${id}`,

                {

                    orderStatus: status

                }

            );

            toast.success(res.data.message);

            getOrder();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Status update failed"

            );

        }

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "Placed":
                return "secondary";

            case "Confirmed":
                return "info";

            case "Shipped":
                return "primary";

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

                <h3>

                    Loading Order...

                </h3>

            </div>

        );

    }

    if (!order) {

        return (

            <div className="container py-5 text-center">

                <h3>

                    Order Not Found

                </h3>

                <Link

                    to="/orders"

                    className="btn btn-warning mt-3"

                >

                    Back

                </Link>

            </div>

        );

    }

    return (

        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>

                    Order Details

                </h2>

                <Link

                    to="/orders"

                    className="btn btn-secondary"

                >

                    Back

                </Link>

            </div>

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-4">

                            <h6>Order ID</h6>

                            <p>{order._id}</p>

                        </div>

                        <div className="col-md-4">

                            <h6>Customer</h6>

                            <p>{order.user?.name}</p>

                            <small>{order.user?.email}</small>

                        </div>

                        <div className="col-md-4">

                            <h6>Order Date</h6>

                            <p>

                                {

                                    new Date(

                                        order.createdAt

                                    ).toLocaleDateString()

                                }

                            </p>

                        </div>

                    </div>

                    <hr />

                    <div className="row">

                        <div className="col-md-4">

                            <h6>Payment</h6>

                            <p>{order.paymentMethod}</p>

                        </div>

                        <div className="col-md-4">

                            <h6>Payment Status</h6>

                            <span

                                className={`badge bg-${getPaymentBadge(

                                    order.paymentStatus

                                )}`}

                            >

                                {order.paymentStatus}

                            </span>

                        </div>

                        <div className="col-md-4">

                            <h6>Order Status</h6>

                            <span

                                className={`badge bg-${getStatusBadge(

                                    order.orderStatus

                                )}`}

                            >

                                {order.orderStatus}

                            </span>

                        </div>

                    </div>

                    <hr className="my-4" />

                    <h4 className="mb-3">

                        Shipping Address

                    </h4>

                    <div className="card mb-4">

                        <div className="card-body">

                            <h5>

                                {order.shippingAddress?.fullName}

                            </h5>

                            <p className="mb-1">

                                {order.shippingAddress?.phone}

                            </p>

                            <p className="mb-1">

                                {order.shippingAddress?.address}

                            </p>

                            <p className="mb-0">

                                {order.shippingAddress?.city},

                                {" "}

                                {order.shippingAddress?.state}

                                {" - "}

                                {order.shippingAddress?.pincode}

                            </p>

                        </div>

                    </div>

                    <h4 className="mb-3">

                        Ordered Products

                    </h4>

                    {

                        order.items.map((item) => (

                            <div

                                key={item._id}

                                className="card mb-3"

                            >

                                <div className="card-body d-flex align-items-center">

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

                                        <h5>

                                            {item.title}

                                        </h5>

                                        <p className="mb-1">

                                            Quantity :

                                            {" "}

                                            {item.qty}

                                        </p>

                                        <p className="mb-0">

                                            Price :

                                            ₹{item.price}

                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))

                    }

                    <hr className="my-4" />

                    <h4 className="mb-3">

                        Update Order Status

                    </h4>

                    <div className="row align-items-end">

                        <div className="col-md-6">

                            <select

                                className="form-select"

                                value={status}

                                onChange={(e) =>

                                    setStatus(e.target.value)

                                }

                            >

                                <option value="Placed">

                                    Placed

                                </option>

                                <option value="Confirmed">

                                    Confirmed

                                </option>

                                <option value="Shipped">

                                    Shipped

                                </option>

                                <option value="Out for Delivery">

                                    Out for Delivery

                                </option>

                                <option value="Delivered">

                                    Delivered

                                </option>

                                <option value="Cancelled">

                                    Cancelled

                                </option>

                                <option value="Returned">

                                    Returned

                                </option>

                            </select>

                        </div>

                        <div className="col-md-3">

                            <button

                                className="btn btn-primary w-100"

                                onClick={updateStatus}

                            >

                                Update Status

                            </button>

                        </div>

                    </div>

                    <hr className="my-4" />

                    <h4>

                        Order Progress

                    </h4>

                    <div className="progress mt-3 mb-3" style={{ height: "10px" }}>

                        <div
                            className="progress-bar bg-success"
                            style={{
                                width:
                                    status === "Placed"
                                        ? "20%"
                                        : status === "Confirmed"
                                            ? "40%"
                                            : status === "Shipped"
                                                ? "60%"
                                                : status === "Out for Delivery"
                                                    ? "80%"
                                                    : status === "Delivered"
                                                        ? "100%"
                                                        : "100%"
                            }}
                        ></div>

                    </div>

                    <div className="d-flex justify-content-between small">

                        <span>Placed</span>

                        <span>Confirmed</span>

                        <span>Shipped</span>

                        <span>Out for Delivery</span>

                        <span>Delivered</span>

                    </div>

                    <hr className="my-4" />

                    <h4 className="mb-3">

                        Price Summary

                    </h4>

                    <div className="card">

                        <div className="card-body">

                            <div className="d-flex justify-content-between mb-2">

                                <span>

                                    Discount

                                </span>

                                <strong>

                                    ₹{order.discount}

                                </strong>

                            </div>

                            <div className="d-flex justify-content-between mb-2">

                                <span>

                                    Tax

                                </span>

                                <strong>

                                    ₹{order.taxAmount}

                                </strong>

                            </div>

                            <div className="d-flex justify-content-between mb-2">

                                <span>

                                    Delivery Charge

                                </span>

                                <strong>

                                    ₹{order.deliveryCharge}

                                </strong>

                            </div>

                            <hr />

                            <div className="d-flex justify-content-between fs-5">

                                <strong>

                                    Total Amount

                                </strong>

                                <strong className="text-success">

                                    ₹{order.totalAmount}

                                </strong>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default OrderDetails;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const Orders = () => {

    const [orders, setOrders] = useState([]);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    const getOrders = async () => {

        try {

            const res = await axiosInstance.get("/order");

            setOrders(res.data.orders);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load orders"

            );

        }

    };

    const deleteOrder = async (id) => {

        const confirmDelete = window.confirm(

            "Delete this order?"

        );

        if (!confirmDelete) return;

        try {

            const res = await axiosInstance.delete(

                `/order/delete/${id}`

            );

            toast.success(res.data.message);

            getOrders();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Delete failed"

            );

        }

    };

    useEffect(() => {

        getOrders();

    }, []);

    const filteredOrders = orders.filter((order) => {

        const customer = order.user?.name || "";

        const matchSearch = customer

            .toLowerCase()

            .includes(search.toLowerCase());

        const matchStatus =

            statusFilter === ""

                ? true

                : order.orderStatus === statusFilter;

        return matchSearch && matchStatus;

    });    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Orders

                </h2>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row g-3">

                        <div className="col-md-6">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search Customer..."

                                value={search}

                                onChange={(e) =>

                                    setSearch(e.target.value)

                                }

                            />

                        </div>

                        <div className="col-md-3">

                            <select

                                className="form-select"

                                value={statusFilter}

                                onChange={(e) =>

                                    setStatusFilter(e.target.value)

                                }

                            >

                                <option value="">

                                    All Status

                                </option>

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

                    </div>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>Order ID</th>

                                    <th>Customer</th>

                                    <th>Total</th>

                                    <th>Payment</th>

                                    <th>Status</th>

                                    <th>Date</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>                            {

                                filteredOrders.length > 0 ?

                                    filteredOrders.map((order) => (

                                        <tr key={order._id}>

                                            <td>

                                                #{order._id.slice(-6).toUpperCase()}

                                            </td>

                                            <td>

                                                <div>

                                                    <strong>

                                                        {order.user?.name}

                                                    </strong>

                                                    <br />

                                                    <small className="text-muted">

                                                        {order.user?.email}

                                                    </small>

                                                </div>

                                            </td>

                                            <td>

                                                ₹{order.totalAmount}

                                            </td>

                                            <td>

                                                <span

                                                    className={`badge ${

                                                        order.paymentStatus === "Paid"

                                                            ? "bg-success"

                                                            : order.paymentStatus === "Failed"

                                                            ? "bg-danger"

                                                            : "bg-warning text-dark"

                                                    }`}

                                                >

                                                    {order.paymentStatus}

                                                </span>

                                            </td>

                                            <td>

                                                <span

                                                    className={`badge ${

                                                        order.orderStatus === "Delivered"

                                                            ? "bg-success"

                                                            : order.orderStatus === "Cancelled"

                                                            ? "bg-danger"

                                                            : order.orderStatus === "Shipped"

                                                            ? "bg-primary"

                                                            : order.orderStatus === "Confirmed"

                                                            ? "bg-info text-dark"

                                                            : order.orderStatus === "Out for Delivery"

                                                            ? "bg-secondary"

                                                            : "bg-warning text-dark"

                                                    }`}

                                                >

                                                    {order.orderStatus}

                                                </span>

                                            </td>

                                            <td>

                                                {

                                                    new Date(

                                                        order.createdAt

                                                    ).toLocaleDateString()

                                                }

                                            </td>

                                            <td>

                                                <Link

                                                    to={`/order/${order._id}`}

                                                    className="btn btn-info btn-sm me-2"

                                                >

                                                    View

                                                </Link>

                                                <button

                                                    className="btn btn-danger btn-sm"

                                                    onClick={() =>

                                                        deleteOrder(order._id)

                                                    }

                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                    :

                                    (

                                        <tr>

                                            <td

                                                colSpan="7"

                                                className="text-center py-4"

                                            >

                                                No Orders Found

                                            </td>

                                        </tr>

                                    )

                            }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Orders;
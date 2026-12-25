import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Cart = () => {

    const navigate = useNavigate();

    const [cart, setCart] = useState({ items: [] });

    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {

        try {

            const res = await axiosInstance.get("/cart");

            const cartData = res.data.cart || { items: [] };

            setCart(cartData);

            window.dispatchEvent(new Event("cartUpdated"));

        }

        catch (error) {

            console.log(error);

            setCart({ items: [] });

            toast.error(
                error.response?.data?.message ||
                "Failed to load cart"
            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchCart();

    }, []);

    const removeProduct = async (productId) => {

        try {

            const res = await axiosInstance.delete(
                `/cart/remove/${productId}`
            );

            toast.success(res.data.message);

            window.dispatchEvent(new Event("cartUpdated"));

            fetchCart();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Remove Failed"
            );

        }

    };

    const validItems = cart?.items?.filter(item => item.product) || [];

    if (loading) {

        return (

            <div className="text-center mt-5">

                <h3>Loading...</h3>

            </div>

        );

    }

    if (validItems.length === 0) {

        return (

            <div
                className="container text-center mt-5"
                style={{ minHeight: "60vh" }}
            >

                <img
                    src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                    alt="Empty Cart"
                    width="180"
                />

                <h2 className="mt-4">
                    Your Amazon Cart is Empty
                </h2>

                <p>
                    Looks like you haven't added anything yet.
                </p>

                <Link
                    to="/"
                    className="btn btn-warning mt-3"
                >
                    Continue Shopping
                </Link>

            </div>

        );

    }

    const total = validItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    return (

        <div className="container my-5">

            <div className="row">

                <div className="col-lg-8">

                    {

                        validItems.map((item) => (

                            <div
                                className="card mb-3 p-3"
                                key={item._id}
                            >

                                <div className="row align-items-center">

                                    <div className="col-md-3 text-center">

                                        <img
                                            src={
                                                item.product.images?.length > 0
                                                    ? `http://localhost:8080${item.product.images[0]}`
                                                    : "https://placehold.co/150x150?text=No+Image"
                                            }
                                            alt={item.product.title}
                                            className="img-fluid"
                                            style={{
                                                height: "150px",
                                                objectFit: "contain"
                                            }}
                                        />

                                    </div>

                                    <div className="col-md-6">

                                        <h4>{item.product.title}</h4>

                                        <p>
                                            <strong>Brand :</strong> {item.product.brand}
                                        </p>

                                        <p
                                            className="text-muted"
                                            style={{
                                                display: "-webkit-box",
                                                WebkitLineClamp: 3,
                                                WebkitBoxOrient: "vertical",
                                                overflow: "hidden"
                                            }}
                                        >
                                            {item.product.description}
                                        </p>

                                        <h3 className="text-danger">
                                            ₹{item.price}
                                        </h3>

                                        <p>
                                            Qty : {item.qty}
                                        </p>

                                    </div>

                                    <div className="col-md-3">

                                        <button
                                            className="btn btn-danger w-100"
                                            onClick={() =>
                                                removeProduct(item.product._id)
                                            }
                                        >
                                            Remove
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))

                    }

                </div>

                <div className="col-lg-4">

                    <div className="card p-4 shadow">

                        <h2 className="fw-bold">
                            Cart Summary
                        </h2>

                        <hr />

                        <h4>
                            Total Items : {validItems.length}
                        </h4>

                        <h2 className="mt-4 text-success">
                            ₹{total}
                        </h2>

                        <button
                            className="btn btn-warning w-100 mt-4"
                            style={{
                                fontWeight: "600"
                            }}
                            onClick={() => navigate("/checkout")}
                        >
                            Place Order
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Cart;
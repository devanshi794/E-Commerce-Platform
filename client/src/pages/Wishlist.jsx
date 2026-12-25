import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Wishlist = () => {

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getWishlist();

    }, []);

    const getWishlist = async () => {

        try {

            const res = await axiosInstance.get("/wishlist");

            if (res.data.wishlist && res.data.wishlist.products) {

                setWishlist(res.data.wishlist.products);

            }

            else {

                setWishlist([]);

            }

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load wishlist"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const removeFromWishlist = async (id) => {

        try {

            const res = await axiosInstance.delete(

                `/wishlist/remove/${id}`

            );

            toast.success(res.data.message);

            getWishlist();

            window.dispatchEvent(new Event("wishlistUpdated"));

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to remove item"

            );

        }

    };

    const moveToCart = async (productId) => {

        try {

            await axiosInstance.post(

                "/cart/add",

                {

                    productId,

                    qty: 1

                }

            );

            await axiosInstance.delete(

                `/wishlist/remove/${productId}`

            );

            toast.success("Product moved to Cart");

            getWishlist();

            window.dispatchEvent(new Event("cartUpdated"));
            window.dispatchEvent(new Event("wishlistUpdated"));

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to move product"

            );

        }

    };

    if (loading) {

        return (

            <div className="container py-5 text-center">

                <h4>Loading Wishlist...</h4>

            </div>

        );

    }

    if (wishlist.length === 0) {

        return (

            <div className="container py-5 text-center">

                <h3>Your Wishlist is Empty</h3>

                <p>Save your favourite products here.</p>

                <Link

                    to="/"

                    className="btn btn-warning fw-bold"

                >

                    Continue Shopping

                </Link>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">

                My Wishlist

            </h2>

            <div className="row justify-content-start">

                {

                    wishlist.map((product) => (

                        <div

                            className="col-lg-3 col-md-4 col-sm-6 mb-4"

                            key={product._id}

                        >

                            <div

                                className="card shadow-sm mx-auto"

                                style={{

                                    width: "250px",

                                    borderRadius: "15px",

                                    overflow: "hidden",

                                    border: "none"

                                }}

                            >

                                <Link

                                    to={`/product/${product._id}`}

                                    style={{

                                        textDecoration: "none",

                                        color: "black"

                                    }}

                                >

                                    <img

                                        src={

                                            product.images?.length > 0

                                                ? `http://localhost:8080${product.images[0]}`

                                                : "https://placehold.co/300x300?text=No+Image"

                                        }

                                        alt={product.title}

                                        className="card-img-top"

                                        style={{

                                            height: "170px",

                                            objectFit: "contain",

                                            padding: "12px"

                                        }}

                                    />

                                </Link>

                                <div

                                    className="card-body d-flex flex-column"

                                    style={{

                                        padding: "15px"

                                    }}

                                >
                                    <h5
                                        style={{
                                            fontSize: "18px",
                                            fontWeight: "600",
                                            marginBottom: "6px"
                                        }}
                                    >
                                        {product.title}
                                    </h5>

                                    <small
                                        className="text-muted"
                                        style={{
                                            marginBottom: "8px"
                                        }}
                                    >
                                        {product.brand}
                                    </small>

                                    <div
                                        style={{
                                            marginBottom: "8px"
                                        }}
                                    >
                                        {
                                            product.discountPrice > 0 ? (
                                                <>
                                                    <span
                                                        style={{
                                                            fontWeight: "bold",
                                                            fontSize: "17px",
                                                            color: "#111"
                                                        }}
                                                    >
                                                        ₹{product.discountPrice}
                                                    </span>

                                                    <span
                                                        className="text-decoration-line-through text-muted ms-2"
                                                        style={{
                                                            fontSize: "14px"
                                                        }}
                                                    >
                                                        ₹{product.price}
                                                    </span>
                                                </>
                                            ) : (
                                                <span
                                                    style={{
                                                        fontWeight: "bold",
                                                        fontSize: "17px"
                                                    }}
                                                >
                                                    ₹{product.price}
                                                </span>
                                            )
                                        }
                                    </div>

                                    <p
                                        className="text-muted"
                                        style={{
                                            fontSize: "14px",
                                            minHeight: "42px",
                                            marginBottom: "12px"
                                        }}
                                    >
                                        {
                                            product.description
                                                ? product.description.substring(0, 55) + "..."
                                                : ""
                                        }
                                    </p>

                                    <button
                                        className="btn"
                                        style={{
                                            background: "#212529",
                                            color: "#fff",
                                            fontWeight: "600",
                                            borderRadius: "8px"
                                        }}
                                        onClick={() =>
                                            moveToCart(product._id)
                                        }
                                    >
                                        Move To Cart
                                    </button>

                                    <button
                                        className="btn btn-outline-danger mt-2"
                                        style={{
                                            fontWeight: "600",
                                            borderRadius: "8px"
                                        }}
                                        onClick={() =>
                                            removeFromWishlist(product._id)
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

        </div>

    );

};

export default Wishlist;
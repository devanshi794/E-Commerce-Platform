import React from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";
import {
    FaStar,
    FaStarHalfAlt,
    FaRegStar
} from "react-icons/fa";

const ProductCard = ({ product }) => {

    const addToCart = async () => {

        try {

            const res = await axiosInstance.post("/cart/add", {
                productId: product._id,
                qty: 1
            });

            toast.success(res.data.message);

            window.dispatchEvent(new Event("cartUpdated"));

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };

    const price =
        product.discountPrice > 0
            ? product.discountPrice
            : product.price;

    const discount =
        product.discountPrice > 0
            ? Math.round(
                ((product.price - product.discountPrice) /
                    product.price) *
                100
            )
            : 0;

    const renderStars = (rating = 0) => {

        const stars = [];

        const fullStars = Math.floor(rating);

        const hasHalfStar = rating % 1 >= 0.5;

        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <FaStar
                    key={`full-${i}`}
                    style={{
                        color: "#FFA41C",
                        fontSize: "16px",
                        marginRight: "2px"
                    }}
                />
            );
        }

        if (hasHalfStar) {
            stars.push(
                <FaStarHalfAlt
                    key="half"
                    style={{
                        color: "#FFA41C",
                        fontSize: "16px",
                        marginRight: "2px"
                    }}
                />
            );
        }

        for (let i = 0; i < emptyStars; i++) {
            stars.push(
                <FaRegStar
                    key={`empty-${i}`}
                    style={{
                        color: "#FFA41C",
                        fontSize: "16px",
                        marginRight: "2px"
                    }}
                />
            );
        }

        return stars;

    };

    return (

        <div
            className="card border-0 h-100"
            style={{
                borderRadius: "0",
                transition: "0.25s",
                cursor: "pointer",
                overflow: "hidden",
                boxShadow: "0 1px 3px rgba(0,0,0,.12)"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                    "0 4px 15px rgba(0,0,0,.18)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                    "0 1px 3px rgba(0,0,0,.12)";
            }}
        >

            <Link
                to={`/product/${product._id}`}
                style={{
                    textDecoration: "none",
                    color: "#111"
                }}
            >

                <div
                    style={{
                        background: "#fff",
                        padding: "20px",
                        height: "220px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        position: "relative"
                    }}
                >

                    <img
                        src={
                            product.images?.length > 0
                                ? `http://localhost:8080${product.images[0]}`
                                : "https://placehold.co/300x300?text=No+Image"
                        }
                        alt={product.title}
                        style={{
                            maxWidth: "100%",
                            maxHeight: "180px",
                            objectFit: "contain"
                        }}
                    />

                </div>

                <div className="px-3 pb-3">

                    <h6
                        style={{
                            fontWeight: "500",
                            minHeight: "45px",
                            marginBottom: "6px",
                            lineHeight: "22px",
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical"
                        }}
                    >
                        {product.title}
                    </h6>

                    <div
                        style={{
                            color: "#f59e0b",
                            fontSize: "14px",
                            marginBottom: "6px"
                        }}
                    >
                        {renderStars(product.ratings || 0)}

                        <span
                            style={{
                                color: "#666",
                                marginLeft: "5px"
                            }}
                        >
                            ({product.ratings || 0})
                        </span>
                    </div>

                    <div
                        className="d-flex align-items-center gap-2"
                        style={{
                            marginBottom: "6px"
                        }}
                    >

                        <span
                            style={{
                                fontSize: "28px",
                                fontWeight: "700",
                                color: "#111"
                            }}
                        >
                            ₹{price}
                        </span>

                        {
                            product.discountPrice > 0 && (

                                <span
                                    className="text-decoration-line-through text-muted"
                                    style={{
                                        fontSize: "15px"
                                    }}
                                >
                                    ₹{product.price}
                                </span>

                            )
                        }

                    </div>

                    <small
                        className="text-success"
                        style={{
                            fontWeight: "600"
                        }}
                    >
                        Free Delivery
                    </small>
                    <div
                        style={{
                            marginTop: "12px"
                        }}
                    >

                        <button
                            className="btn w-100"
                            onClick={(e) => {
                                e.preventDefault();
                                addToCart();
                            }}
                            style={{
                                background: "#d99009",
                                color: "#000",
                                fontWeight: "600",
                                borderRadius: "25px",
                                padding: "6px",
                                border: "none"
                            }}
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>

            </Link>

        </div>

    );

};

export default ProductCard;
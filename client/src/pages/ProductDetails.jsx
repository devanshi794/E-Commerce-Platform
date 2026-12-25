import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";
import ProductCard from "../components/ProductCard";
import {
    FaStar,
    FaStarHalfAlt,
    FaRegStar
} from "react-icons/fa";


const ProductDetails = () => {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const getProduct = async () => {

        try {

            const res = await axiosInstance.get(`/product/${id}`);

            setProduct(res.data.product);

            getReviews(res.data.product._id);

            getRelatedProducts(

                typeof res.data.product.category === "object"
                    ? res.data.product.category._id
                    : res.data.product.category,

                res.data.product._id

            );

        }

        catch (error) {

            console.log(error);

            toast.error("Product Not Found");

        }

    };

    const getReviews = async (productId) => {

        try {

            const res = await axiosInstance.get(
                `/review/product/${productId}`
            );

            setReviews(res.data.reviews);

        }

        catch (error) {

            console.log(error);

        }

    };

    const submitReview = async () => {

        try {

            const res = await axiosInstance.post(
                "/review/add",
                {
                    productId: product._id,
                    rating,
                    comment
                }
            );

            toast.success(res.data.message);

            setRating(5);

            setComment("");

            getReviews(product._id);

            getProduct();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };

    const getRelatedProducts = async (
        categoryId,
        productId
    ) => {

        try {

            const res = await axiosInstance.get("/product");

            const filtered = res.data.products.filter((item) => {

                const itemCategory =
                    typeof item.category === "object"
                        ? item.category?._id
                        : item.category;

                return (
                    itemCategory === categoryId &&
                    item._id !== productId
                );

            });

            setRelatedProducts(filtered);

        }

        catch (error) {

            console.log(error);

        }

    };

    const addToCart = async () => {

        try {

            const res = await axiosInstance.post(
                "/cart/add",
                {
                    productId: product._id,
                    qty: 1
                }
            );

            window.dispatchEvent(new Event("cartUpdated"));

            toast.success(res.data.message);

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };

    const addToWishlist = async () => {

        try {

            const res = await axiosInstance.post(
                "/wishlist/add",
                {
                    productId: product._id
                }
            );

            toast.success(res.data.message);

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };

    useEffect(() => {

        if (id) {

            getProduct();

        }

    }, [id]);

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
                        fontSize: "18px",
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
                        fontSize: "18px",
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
                        fontSize: "18px",
                        marginRight: "2px"
                    }}
                />
            );

        }

        return stars;

    };

    if (!product) {

        return (

            <div className="container text-center my-5">
                <h3>Loading...</h3>
            </div>

        );

    }

    return (

        <div className="container my-5">

            <div className="row g-4">

                <div className="col-lg-5">

                    <div
                        className="bg-white shadow-sm p-4"
                        style={{
                            borderRadius: "15px"
                        }}
                    >

                        <img
                            src={
                                product.images?.length > 0
                                    ? `http://localhost:8080${product.images[0]}`
                                    : "https://placehold.co/500x500?text=No+Image"
                            }
                            alt={product.title}
                            className="img-fluid"
                            style={{
                                width: "100%",
                                height: "410px",
                                objectFit: "contain"
                            }}
                        />

                    </div>

                </div>

                <div className="col-lg-7">

                    <div
                        className="bg-white shadow-sm"
                        style={{
                            borderRadius: "15px",
                            padding: "18px"
                        }}
                    >

                        <span className="badge bg-success mb-2">
                            In Stock
                        </span>

                        <h2
                            className="fw-bold"
                            style={{
                                fontSize: "32px",
                                marginBottom: "8px"
                            }}
                        >
                            {product.title}
                        </h2>

                        <p className="text-muted mb-2">
                            Brand :
                            <strong> {product.brand}</strong>
                        </p>

                        <div className="d-flex align-items-center mb-2">

                            {renderStars(product.ratings || 0)}

                            <span className="ms-2 text-muted">
                                ({product.ratings || 0} Ratings)
                            </span>

                        </div>

                        <div className="mb-2">

                            <span
                                style={{
                                    color: "#B12704",
                                    fontWeight: "600",
                                    fontSize: "26px"
                                }}
                            >
                                ₹{
                                    product.discountPrice > 0
                                        ? product.discountPrice
                                        : product.price
                                }
                            </span>

                            {
                                product.discountPrice > 0 && (

                                    <span className="ms-3 text-decoration-line-through text-muted fs-5">
                                        ₹{product.price}
                                    </span>

                                )
                            }

                        </div>

                        <p
                            style={{
                                lineHeight: "26px",
                                color: "#555",
                                marginBottom: "12px"
                            }}
                        >
                            {product.description}
                        </p>

                        <p className="mb-2">
                            <strong>Warranty :</strong> {product.warranty}
                        </p>

                        <p
                            className={
                                product.stock > 0
                                    ? "text-success fw-bold mb-3"
                                    : "text-danger fw-bold mb-3"
                            }
                        >
                            {
                                product.stock > 0
                                    ? `Available Stock : ${product.stock}`
                                    : "Out Of Stock"
                            }
                        </p>

                        {
                            product.stock > 0 && (

                                <div className="d-flex gap-3 mt-3 align-items-center">

                                    <button
                                        className="btn"
                                        onClick={addToCart}
                                        style={{
                                            background: "#FFD814",
                                            borderRadius: "30px",
                                            padding: "12px 35px",
                                            fontWeight: "600",
                                            border: "none"
                                        }}
                                    >
                                        Add To Cart
                                    </button>

                                    <button
                                        onClick={addToWishlist}
                                        className="btn"
                                        style={{
                                            background: "#fff",
                                            color: "#111",
                                            border: "1px solid #bdbdbd",
                                            borderRadius: "30px",
                                            padding: "10px 33px",
                                            fontSize: "17px",
                                            fontWeight: "500",
                                            boxShadow: "0 1px 2px rgba(0,0,0,0.08)"
                                        }}
                                    >
                                        Add to WishList
                                    </button>

                                </div>

                            )
                        }

                    </div>

                </div>

            </div>

            <hr className="my-5" />

            <div className="row">

                <div className="col-lg-8">

                    <h3 className="fw-bold mb-4">
                        Customer Reviews
                    </h3>

                    {
                        reviews.length > 0 ?

                            reviews.map((review) => (

                                <div
                                    key={review._id}
                                    className="border rounded p-3 mb-3"
                                >

                                    <h6 className="fw-bold">
                                        {review.user?.name}
                                    </h6>

                                    <div className="d-flex align-items-center mb-2">

                                        {renderStars(review.rating)}

                                        <span className="ms-2">
                                            {review.rating}/5
                                        </span>

                                    </div>

                                    <p>
                                        {review.comment}
                                    </p>

                                </div>

                            ))

                            :

                            <p>No Reviews Yet</p>

                    }

                    <hr />

                    <h4 className="fw-bold mb-3">
                        Write a Review
                    </h4>

                    <div className="mb-3">

                        <label className="form-label">
                            Rating
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            min="1"
                            max="5"
                            step="0.1"
                            value={rating}
                            onChange={(e) =>
                                setRating(Number(e.target.value))
                            }
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Comment
                        </label>

                        <textarea
                            className="form-control"
                            rows="4"
                            value={comment}
                            onChange={(e) =>
                                setComment(e.target.value)
                            }
                            required
                        />

                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={() => {

                            if (!comment.trim()) {

                                toast.error("Please enter your review.");

                                return;

                            }

                            submitReview();

                        }}
                    >
                        Submit Review
                    </button>

                </div>

            </div>

            <hr className="my-5" />

            <h3 className="fw-bold mb-4">
                Related Products
            </h3>

            <div className="row g-4">

                {
                    relatedProducts.length > 0 ?

                        relatedProducts.map((item) => (

                            <div
                                className="col-lg-3 col-md-4 col-sm-6"
                                key={item._id}
                            >

                                <ProductCard
                                    product={item}
                                />

                            </div>

                        ))

                        :

                        <div className="text-center py-5">

                            <h5>
                                No Related Products Found
                            </h5>

                        </div>

                }

            </div>

        </div>

    );

};

export default ProductDetails;
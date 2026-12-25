import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
    FaSearch,
    FaMapMarkerAlt,
    FaHeart,
    FaShoppingCart,
    FaUserCircle
} from "react-icons/fa";
import logo from "../assets/logo.webp";

const Header = () => {

    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    useEffect(() => {
        setSearch(searchParams.get("search") || "");
    }, [searchParams]);

    const [user, setUser] = useState(null);

    const [search, setSearch] = useState("");

    const [wishlistCount, setWishlistCount] = useState(0);

    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {

        const userData = localStorage.getItem("user");

        if (userData) {

            setUser(JSON.parse(userData));

            getWishlistCount();

            getCartCount();

        }

        const updateCart = () => {

            getCartCount();

        };

        const updateWishlist = () => {

            getWishlistCount();

        };

        window.addEventListener("cartUpdated", updateCart);

        window.addEventListener("wishlistUpdated", updateWishlist);

        return () => {

            window.removeEventListener("cartUpdated", updateCart);

            window.removeEventListener("wishlistUpdated", updateWishlist);

        };

    }, []);

    const getWishlistCount = async () => {

        try {

            const res = await axiosInstance.get("/wishlist");

            if (
                res.data.wishlist &&
                Array.isArray(res.data.wishlist.products)
            ) {

                setWishlistCount(res.data.wishlist.products.length);

            }

            else {

                setWishlistCount(0);

            }

        }

        catch (error) {

            console.log(error);

            setWishlistCount(0);

        }

    };

    const getCartCount = async () => {

        try {

            const res = await axiosInstance.get("/cart");

            const items = res.data.cart?.items || [];

            const validItems = items.filter(item => item.product);

            setCartCount(validItems.length);

        }

        catch (error) {

            console.log(error);

            setCartCount(0);

        }

    };

    const handleSearch = () => {

        const keyword = search.trim();

        navigate(`/?search=${encodeURIComponent(keyword)}`);

    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter") {

            e.preventDefault();

            handleSearch();

        }

    };

    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setUser(null);

        navigate("/");

    }; return (

        <header
            style={{
                background: "#131921",
                padding: "6px 20px",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                gap: "20px",
            }}
        >

            <Link
                to="/"
                style={{
                    display: "flex",
                    alignItems: "center",
                    textDecoration: "none"
                }}
            >

                <img
                    src={logo}
                    alt="Logo"
                    style={{
                        width: "110px",
                        height: "50px",
                        objectFit: "contain",
                    }}
                />

            </Link>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                }}
            >

                <FaMapMarkerAlt size={20} />

                <div
                    style={{
                        marginLeft: "6px",
                        lineHeight: "16px"
                    }}
                >

                    <small style={{ color: "#ddd" }}>
                        Deliver to
                    </small>

                    <br />

                    <strong>
                        Surat 395005
                    </strong>

                </div>

            </div>

            <div
                style={{
                    flex: 1,
                    display: "flex",
                    background: "#fff",
                    borderRadius: "5px",
                    overflow: "hidden",
                }}
            >

                <select
                    style={{
                        border: "none",
                        background: "#e6e6e6",
                        padding: "10px",
                        outline: "none",
                    }}
                >

                    <option>All</option>
                    <option>Mobiles</option>
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home & Kitchen</option>
                    <option>Beauty</option>
                    <option>Books</option>
                    <option>Sports</option>
                    <option>Toys</option>
                    <option>Grocery</option>
                    <option>Appliances</option>
                    <option>Furniture</option>
                    <option>Watches</option>
                    <option>Footwear</option>

                </select>

                <input
                    type="text"
                    placeholder="Search Products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{
                        flex: 1,
                        border: "none",
                        outline: "none",
                        padding: "10px",
                    }}
                />

                <button
                    onClick={handleSearch}
                    style={{
                        border: "none",
                        background: "#f9a825",
                        width: "60px",
                        cursor: "pointer",
                    }}
                >

                    <FaSearch size={22} />

                </button>

            </div>

            {

                user ?

                    <Link
                        to="/profile"
                        style={{
                            color: "#fff",
                            textDecoration: "none"
                        }}
                    >

                        <small>Hello, {user.name}</small>

                        <br />

                        <strong>
                            <FaUserCircle /> Account & Lists
                        </strong>

                    </Link>

                    :

                    <Link
                        to="/register"
                        style={{
                            color: "#fff",
                            textDecoration: "none"
                        }}
                    >

                        <small>Hello, Sign In</small>

                        <br />

                        <strong>
                            <FaUserCircle /> Account & Lists
                        </strong>

                    </Link>

            }

            <Link
                to="/my-orders"
                style={{
                    color: "#fff",
                    textDecoration: "none"
                }}
            >

                <small>Returns</small>

                <br />

                <strong>& Orders</strong>

            </Link>

            <Link
                to="/wishlist"
                style={{
                    color: "#fff",
                    fontSize: "24px",
                    position: "relative"
                }}
            >

                <FaHeart />

                {wishlistCount > 0 && (

                    <span
                        style={{
                            position: "absolute",
                            top: "-10px",
                            right: "-10px",
                            background: "#f9a825",
                            color: "#000",
                            borderRadius: "50%",
                            width: "20px",
                            height: "20px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "12px",
                            fontWeight: "bold"
                        }}
                    >

                        {wishlistCount}

                    </span>

                )}

            </Link>

            <Link
                to="/cart"
                style={{
                    color: "#fff",
                    fontSize: "24px",
                    position: "relative"
                }}
            >

                <FaShoppingCart />

                {cartCount > 0 && (

                    <span
                        style={{
                            position: "absolute",
                            top: "-10px",
                            right: "-10px",
                            background: "#f9a825",
                            color: "#000",
                            borderRadius: "50%",
                            width: "20px",
                            height: "20px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "12px",
                            fontWeight: "bold"
                        }}
                    >

                        {cartCount}

                    </span>

                )}

            </Link>

        </header>

    );

};

export default Header;
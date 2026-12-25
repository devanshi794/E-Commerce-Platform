import React from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";

const Navbar = () => {

    const categories = [
        "Mobiles",
        "Electronics",
        "Fashion",
        "Home & Kitchen",
        "Beauty",
        "Books",
        "Sports",
        "Toys",
        "Grocery",
        "Appliances",
        "Furniture",
        "Watches",
        "Footwear"
    ];

    return (

        <nav
            style={{
                background: "#232f3e",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evenly",
                padding: "0 15px"
            }}
        >

            <Link
                to="/products/all"
                style={{
                    color: "#fff",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600"
                }}
            >
                <FaBars />
                All
            </Link>

            {categories.map((category) => (

                <Link
                    key={category}
                    to={`/products/${encodeURIComponent(category)}`}
                    style={{
                        color: "#fff",
                        textDecoration: "none",
                        fontSize: "14px",
                        fontWeight: "500",
                        transition: "0.3s"
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.color = "#ffb84d";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.color = "#fff";
                    }}
                >
                    {category}
                </Link>

            ))}

        </nav>

    );

};

export default Navbar;
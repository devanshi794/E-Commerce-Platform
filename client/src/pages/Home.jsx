import React, { useEffect, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import ProductSlider from "../components/ProductSlider";
import ProductCard from "../components/ProductCard";

const Home = () => {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [searchParams] = useSearchParams();

    const { category } = useParams();

    const search = searchParams.get("search") || "";

    console.log("Current URL Search =", window.location.search);
    console.log("Search Param =", search);

    const getProducts = async () => {

        try {

            setLoading(true);

            let url = "/product";

            if (search.trim() !== "") {

                url += `?search=${encodeURIComponent(search.trim())}`;

            }

            console.log("API URL :", url);

            const res = await axiosInstance.get(url);

            let data = res.data.products || [];

            console.log("Products From API :", data);

            if (category && category !== "all") {

                const selectedCategory = decodeURIComponent(category).toLowerCase();

                data = data.filter((item) => {

                    if (item.category && typeof item.category === "object") {

                        return (
                            item.category.name &&
                            item.category.name.toLowerCase() === selectedCategory
                        );

                    }

                    return false;

                });

            }

            setProducts(data);

        }

        catch (error) {

            console.log(error);

            setProducts([]);

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        getProducts();

    }, [search, category]);

    return (

        <>

            {!search && <ProductSlider />}

            <div
                className="container-fluid"
                style={{
                    background: "#f5f5f5",
                    minHeight: "100vh",
                    paddingBottom: "40px"
                }}
            >

                <div
                    className="container-fluid px-5"
                    style={{
                        position: "relative",
                        marginTop: search ? "30px" : "-80px",
                        zIndex: 10
                    }}
                >

                    <div
                        className="bg-white shadow-sm"
                        style={{
                            borderRadius: "15px",
                            padding: "25px"
                        }}
                    >

                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <h3
                                className="fw-bold mb-0"
                                style={{
                                    color: "#111",
                                    fontSize: "30px"
                                }}
                            >

                                {
                                    search
                                        ? `"${search}" Results`
                                        : category && category !== "all"
                                            ? decodeURIComponent(category)
                                            : "Featured Products"
                                }

                            </h3>

                            <span
                                className="badge"
                                style={{
                                    background: "#d99009",
                                    color: "#fff",
                                    padding: "10px 18px",
                                    fontSize: "15px",
                                    borderRadius: "30px"
                                }}
                            >
                                {products.length} Products
                            </span>

                        </div>

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                marginLeft: "-10px",
                                marginRight: "-10px"
                            }}
                        >

                            {loading ? (

                                <div
                                    className="text-center py-5"
                                    style={{
                                        width: "100%"
                                    }}
                                >
                                    <h4>Loading Products...</h4>
                                </div>

                            ) : products.length > 0 ? (

                                products.map((product) => (

                                    <div
                                        key={product._id}
                                        style={{
                                            width: "20%",
                                            padding: "10px"
                                        }}
                                    >

                                        <ProductCard
                                            product={product}
                                        />

                                    </div>

                                ))

                            ) : (

                                <div
                                    className="text-center py-5"
                                    style={{
                                        width: "100%"
                                    }}
                                >

                                    <h4 className="fw-bold">
                                        No Products Found
                                    </h4>

                                    <p className="text-muted">
                                        Try another search.
                                    </p>

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </>

    );

};

export default Home;
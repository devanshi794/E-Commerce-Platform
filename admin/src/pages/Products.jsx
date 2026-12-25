import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const Products = () => {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    const getProducts = async () => {

        try {

            const res = await axiosInstance.get("/product");
            setProducts(res.data.products);

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to load products"
            );

        }

    };

    const deleteProduct = async (id) => {

        if (!window.confirm("Are you sure you want to delete this product?")) return;

        try {

            const res = await axiosInstance.delete(`/product/delete/${id}`);

            toast.success(res.data.message);

            getProducts();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Delete failed"
            );

        }

    };

    useEffect(() => {

        getProducts();

    }, []);

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">Products</h2>

                <Link
                    to="/add-product"
                    className="btn btn-primary"
                >
                    + Add Product
                </Link>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row">

                        <div className="col-md-4">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by title or brand..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                    </div>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Brand</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Featured</th>
                                    <th>Status</th>
                                    <th className="text-center">Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredProducts.length > 0 ? (

                                    filteredProducts.map((product) => (

                                        <tr key={product._id}>

                                            <td>

                                                <img
                                                    src={
                                                        product.images?.length
                                                            ? `http://localhost:8080${product.images[0]}`
                                                            : "https://placehold.co/70x70?text=No+Image"
                                                    }
                                                    alt={product.title}
                                                    width="70"
                                                    height="70"
                                                    style={{
                                                        objectFit: "cover",
                                                        borderRadius: "8px"
                                                    }}
                                                />

                                            </td>

                                            <td>{product.title}</td>

                                            <td>{product.brand}</td>

                                            <td>{product.category?.name}</td>

                                            <td>₹{product.price}</td>

                                            <td>{product.stock}</td>

                                            <td>

                                                {product.isFeatured ? (

                                                    <span className="badge bg-warning text-dark">
                                                        Featured
                                                    </span>

                                                ) : (

                                                    <span className="badge bg-secondary">
                                                        No
                                                    </span>

                                                )}

                                            </td>

                                            <td>

                                                {product.isActive ? (

                                                    <span className="badge bg-success">
                                                        Active
                                                    </span>

                                                ) : (

                                                    <span className="badge bg-danger">
                                                        Inactive
                                                    </span>

                                                )}

                                            </td>

                                            <td>
                                                <div
                                                    className="d-flex gap-2 justify-content-center align-items-center"
                                                    style={{
                                                        minWidth: "160px",
                                                        whiteSpace: "nowrap"
                                                    }}
                                                >
                                                    <Link
                                                        to={`/edit-product/${product._id}`}
                                                        className="btn btn-warning btn-sm"
                                                        style={{
                                                            minWidth: "70px"
                                                        }}
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        style={{
                                                            minWidth: "70px"
                                                        }}
                                                        onClick={() => deleteProduct(product._id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td colSpan="9" className="text-center py-4">
                                            No Products Found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Products;
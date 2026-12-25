import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const EditProduct = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);

    const [images, setImages] = useState([]);

    const [preview, setPreview] = useState("");

    const [formData, setFormData] = useState({

        title: "",
        slug: "",
        description: "",
        brand: "",
        category: "",
        subCategory: "",
        price: "",
        discountPrice: "",
        stock: "",
        sku: "",
        specifications: "",
        warranty: "",
        isFeatured: false,
        isActive: true

    });

    const getCategories = async () => {

        try {

            const res = await axiosInstance.get("/category");

            setCategories(res.data.categories);

        }

        catch (error) {

            toast.error("Failed to load categories");

        }

    };

    const getProduct = async () => {

        try {

            const res = await axiosInstance.get(`/product/${id}`);

            const product = res.data.product;

            setFormData({

                title: product.title,
                slug: product.slug,
                description: product.description,
                brand: product.brand,
                category: product.category?._id || "",
                subCategory: product.subCategory,
                price: product.price,
                discountPrice: product.discountPrice,
                stock: product.stock,
                sku: product.sku,
                specifications: product.specifications,
                warranty: product.warranty,
                isFeatured: product.isFeatured,
                isActive: product.isActive

            });

            if (product.images?.length > 0) {

                setPreview(`http://localhost:8080${product.images[0]}`);

            }

        }

        catch (error) {

            toast.error("Product not found");

        }

    };

    useEffect(() => {

        getCategories();

        getProduct();

    }, []);

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        if (name === "title") {

            const slug = value
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-")
                .replace(/[^\w-]+/g, "");

            setFormData({

                ...formData,

                title: value,

                slug

            });

        }

        else {

            setFormData({

                ...formData,

                [name]: type === "checkbox" ? checked : value

            });

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            Object.keys(formData).forEach((key) => {

                data.append(key, formData[key]);

            });

            images.forEach((image) => {

                data.append("images", image);

            }); const res = await axiosInstance.put(

                `/product/update/${id}`,

                data,

                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            toast.success(res.data.message);

            navigate("/products");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to update product"

            );

        }

    };

    return (

        <div className="container-fluid py-4">

            <div className="card shadow border-0">

                <div className="card-header bg-dark text-white">

                    <h3 className="mb-0">

                        Edit Product

                    </h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Product Title</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Slug</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.slug}
                                    readOnly
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Brand</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Category</label>

                                <select
                                    className="form-select"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                >

                                    <option value="">Select Category</option>

                                    {categories.map((category) => (

                                        <option
                                            key={category._id}
                                            value={category._id}
                                        >

                                            {category.name}

                                        </option>

                                    ))}

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Sub Category</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="subCategory"
                                    value={formData.subCategory}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">SKU</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="sku"
                                    value={formData.sku}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">Price</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">Discount Price</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="discountPrice"
                                    value={formData.discountPrice}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">Stock</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="stock"
                                    value={formData.stock}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label className="form-label">Description</label>

                                <textarea
                                    rows="4"
                                    className="form-control"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label className="form-label">Specifications</label>

                                <textarea
                                    rows="3"
                                    className="form-control"
                                    name="specifications"
                                    value={formData.specifications}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Warranty</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="warranty"
                                    value={formData.warranty}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Product Images</label>

                                <input
                                    type="file"
                                    multiple
                                    className="form-control"
                                    onChange={(e) => {

                                        const files = Array.from(e.target.files);

                                        setImages(files);

                                        if (files.length > 0) {

                                            setPreview(URL.createObjectURL(files[0]));

                                        }

                                    }}
                                />

                                {preview && (

                                    <img
                                        src={preview}
                                        alt="Preview"
                                        width="150"
                                        className="mt-3 rounded border"
                                        style={{
                                            objectFit: "cover"
                                        }}
                                    />

                                )}

                            </div>

                            <div className="col-md-6 mb-3">

                                <div className="form-check mt-4">

                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        name="isFeatured"
                                        checked={formData.isFeatured}
                                        onChange={handleChange}
                                    />

                                    <label className="form-check-label">

                                        Featured Product

                                    </label>

                                </div>

                            </div>

                            <div className="col-md-6 mb-3">

                                <div className="form-check mt-4">

                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        name="isActive"
                                        checked={formData.isActive}
                                        onChange={handleChange}
                                    />

                                    <label className="form-check-label">

                                        Active Product

                                    </label>

                                </div>

                            </div>

                        </div>

                        <div className="text-end">

                            <button
                                type="submit"
                                className="btn btn-dark px-5"
                            >

                                Update Product

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default EditProduct;
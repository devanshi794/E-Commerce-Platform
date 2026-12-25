import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const AddProduct = () => {

    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);

    const [images, setImages] = useState([]);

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

            if (Array.isArray(res.data)) {

                setCategories(res.data);

            }

            else if (Array.isArray(res.data.categories)) {

                setCategories(res.data.categories);

            }

            else if (Array.isArray(res.data.data)) {

                setCategories(res.data.data);

            }

            else {

                setCategories([]);

                toast.error("No Categories Found");

            }

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Failed To Load Categories"

            );

        }

    };

    useEffect(() => {

        getCategories();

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

            });

            const res = await axiosInstance.post(

                "/product/add",

                data

            );

            toast.success(res.data.message);

            navigate("/products");

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Something Went Wrong"

            );

        }

    }; return (

        <div className="container-fluid py-4">

            <div className="card shadow border-0">

                <div className="card-header bg-dark text-white">

                    <h3 className="mb-0">

                        Add New Product

                    </h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Product Title

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Slug

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="slug"
                                    value={formData.slug}
                                    readOnly
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Brand

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Category

                                </label>

                                <select
                                    className="form-select"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">

                                        Select Category

                                    </option>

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

                                <label className="form-label">

                                    Sub Category

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="subCategory"
                                    value={formData.subCategory}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    SKU

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="sku"
                                    value={formData.sku}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">

                                    Price

                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">

                                    Discount Price

                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="discountPrice"
                                    value={formData.discountPrice}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">

                                    Stock

                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="stock"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label className="form-label">

                                    Description

                                </label>

                                <textarea
                                    rows="4"
                                    className="form-control"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label className="form-label">

                                    Specifications

                                </label>

                                <textarea
                                    rows="3"
                                    className="form-control"
                                    name="specifications"
                                    value={formData.specifications}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Warranty

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="warranty"
                                    value={formData.warranty}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Product Images

                                </label>

                                <input
                                    type="file"
                                    className="form-control"
                                    accept="image/*"
                                    multiple
                                    onChange={(e) =>
                                        setImages([...e.target.files])
                                    }
                                />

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

                        <div className="text-end mt-4">

                            <button
                                type="submit"
                                className="btn btn-dark px-5"
                            >

                                Save Product

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default AddProduct;
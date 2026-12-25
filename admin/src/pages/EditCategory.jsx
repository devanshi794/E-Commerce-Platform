import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const EditCategory = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        name: "",
        slug: "",
        isActive: true

    });

    const getCategory = async () => {

        try {

            const res = await axiosInstance.get(`/category/${id}`);

            const category = res.data.category;

            setFormData({

                name: category.name,
                slug: category.slug,
                isActive: category.isActive

            });

        }

        catch (error) {

            toast.error("Category not found");

        }

    };

    useEffect(() => {

        getCategory();

    }, []);

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({

            ...formData,

            [name]: type === "checkbox" ? checked : value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await axiosInstance.put(

                `/category/update/${id}`,

                {

                    name: formData.name,
                    slug: formData.slug,
                    isActive: formData.isActive

                }

            );

            toast.success(res.data.message);

            navigate("/categories");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to update category"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container-fluid py-4">

            <div className="card shadow border-0">

                <div className="card-header bg-dark text-white">

                    <h3 className="mb-0">

                        Edit Category

                    </h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Category Name

                                </label>

                                <input

                                    type="text"

                                    className="form-control"

                                    name="name"

                                    value={formData.name}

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

                                    onChange={handleChange}

                                    required

                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <div className="form-check">

                                    <input

                                        type="checkbox"

                                        className="form-check-input"

                                        name="isActive"

                                        checked={formData.isActive}

                                        onChange={handleChange}

                                    />

                                    <label className="form-check-label">

                                        Active Category

                                    </label>

                                </div>

                            </div>

                        </div>

                        <button

                            type="submit"

                            className="btn btn-dark px-5"

                            disabled={loading}

                        >

                            {

                                loading

                                    ? "Updating..."

                                    : "Update Category"

                            }

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default EditCategory;
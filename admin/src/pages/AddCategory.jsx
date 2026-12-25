import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const AddCategory = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        name: "",
        slug: ""

    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "name") {

            const slug = value
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-")
                .replace(/[^\w-]+/g, "");

            setFormData({

                ...formData,

                name: value,

                slug

            });

        }

        else {

            setFormData({

                ...formData,

                [name]: value

            });

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        console.log("Button Clicked");
        console.log("Form Data:", formData);

        try {

            const res = await axiosInstance.post(

                "/category/add",

                {

                    name: formData.name,

                    slug: formData.slug

                }

            );

            console.log("Success Response:", res.data);

            toast.success(res.data.message);

            navigate("/categories");

        }

        catch (error) {

            console.log("Error:", error);
            console.log("Error Response:", error.response);
            console.log("Error Data:", error.response?.data);

            toast.error(

                error.response?.data?.message ||

                "Something went wrong"

            );

        }

    };

    return (

        <div className="container-fluid py-4">

            <div className="card shadow border-0">

                <div className="card-header bg-dark text-white">

                    <h3 className="mb-0">

                        Add New Category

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

                                    readOnly

                                />

                            </div>

                        </div>

                        <div className="text-end mt-4">

                            <button

                                type="submit"

                                className="btn btn-dark px-5"

                            >

                                Save Category

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default AddCategory;
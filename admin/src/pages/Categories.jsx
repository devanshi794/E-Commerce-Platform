import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const Categories = () => {

    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");

    const getCategories = async () => {

        try {

            const res = await axiosInstance.get("/category");

            setCategories(res.data.categories);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load categories"

            );

        }

    };

    const deleteCategory = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this category?"

        );

        if (!confirmDelete) return;

        try {

            const res = await axiosInstance.delete(

                `/category/delete/${id}`

            );

            toast.success(res.data.message);

            getCategories();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Delete failed"

            );

        }

    };

    useEffect(() => {

        getCategories();

    }, []);

    const filteredCategories = categories.filter((category) =>

        category.name.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Categories

                </h2>

                <Link

                    to="/add-category"

                    className="btn btn-primary"

                >

                    + Add Category

                </Link>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row">

                        <div className="col-md-4">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search Category..."

                                value={search}

                                onChange={(e) =>

                                    setSearch(e.target.value)

                                }

                            />

                        </div>

                    </div>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>Name</th>

                                    <th>Slug</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredCategories.length > 0 ? (

                                    filteredCategories.map((category) => (

                                        <tr key={category._id}>

                                            <td className="fw-semibold">

                                                {category.name}

                                            </td>

                                            <td>

                                                {category.slug}

                                            </td>

                                            <td>

                                                {category.isActive ? (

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

                                                <Link

                                                    to={`/edit-category/${category._id}`}

                                                    className="btn btn-warning btn-sm me-2"

                                                >

                                                    Edit

                                                </Link>

                                                <button

                                                    className="btn btn-danger btn-sm"

                                                    onClick={() =>

                                                        deleteCategory(category._id)

                                                    }

                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td

                                            colSpan="4"

                                            className="text-center py-4"

                                        >

                                            No Categories Found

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

export default Categories;
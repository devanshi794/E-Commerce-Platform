import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Users = () => {

    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");

    const getUsers = async () => {

        try {

            const res = await axiosInstance.get("/admin/users");

            setUsers(res.data.users);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load users"

            );

        }

    };

    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(

            "Delete this user?"

        );

        if (!confirmDelete) return;

        try {

            const res = await axiosInstance.delete(

                `/admin/users/${id}`

            );

            toast.success(res.data.message);

            getUsers();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Delete failed"

            );

        }

    };

    useEffect(() => {

        getUsers();

    }, []);

    const filteredUsers = users.filter((user) => {

        if (user.role === "admin") {
            return false;
        }

        return (

            user.name
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            user.email
                .toLowerCase()
                .includes(search.toLowerCase())

        );

    });

    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Users

                </h2>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row">

                        <div className="col-md-5">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search by Name or Email..."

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

                                    <th>Email</th>

                                    <th>Role</th>

                                    <th>Status</th>

                                    <th>Created</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>
                                {

                                    filteredUsers.length > 0 ?

                                        filteredUsers.map((user) => (

                                            <tr key={user._id}>

                                                <td>

                                                    {user.name}

                                                </td>

                                                <td>

                                                    {user.email}

                                                </td>

                                                <td>

                                                    <span

                                                        className={`badge ${user.role === "admin"

                                                            ? "bg-danger"

                                                            : user.role === "subadmin"

                                                                ? "bg-warning text-dark"

                                                                : "bg-primary"

                                                            }`}

                                                    >

                                                        {user.role}

                                                    </span>

                                                </td>

                                                <td>

                                                    <span

                                                        className={`badge ${user.isBlocked

                                                            ? "bg-danger"

                                                            : "bg-success"

                                                            }`}

                                                    >

                                                        {

                                                            user.isBlocked

                                                                ? "Blocked"

                                                                : "Active"

                                                        }

                                                    </span>

                                                </td>

                                                <td>

                                                    {

                                                        new Date(

                                                            user.createdAt

                                                        ).toLocaleDateString()

                                                    }

                                                </td>

                                                <td>

                                                    <button

                                                        className="btn btn-danger btn-sm"

                                                        onClick={() =>

                                                            deleteUser(user._id)

                                                        }

                                                    >

                                                        Delete

                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                        :

                                        (

                                            <tr>

                                                <td

                                                    colSpan="6"

                                                    className="text-center py-4"

                                                >

                                                    No Users Found

                                                </td>

                                            </tr>

                                        )

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Users;
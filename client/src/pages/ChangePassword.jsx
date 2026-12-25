import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const ChangePassword = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        oldPassword: "",
        newPassword: "",
        confirmPassword: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,
            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const {

            oldPassword,
            newPassword,
            confirmPassword

        } = formData;

        if (

            !oldPassword ||
            !newPassword ||
            !confirmPassword

        ) {

            return toast.error("All fields are required");

        }

        if (newPassword !== confirmPassword) {

            return toast.error("Passwords do not match");

        }

        try {

            const res = await axiosInstance.put(

                "/auth/change-password",

                {

                    oldPassword,
                    newPassword

                }

            );

            toast.success(res.data.message);

            navigate("/profile");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Password Change Failed"

            );

        }

    };

    return (

        <div

            className="d-flex justify-content-center align-items-center"

            style={{

                minHeight: "80vh",
                background: "#f5f5f5"

            }}

        >

            <div

                className="card shadow"

                style={{

                    width: "430px",
                    borderRadius: "12px"

                }}

            >

                <div className="card-body p-4">

                    <h2

                        className="text-center fw-bold mb-4"

                        style={{

                            color: "#131921"

                        }}

                    >

                        Change Password

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">

                                Current Password

                            </label>

                            <input

                                type="password"

                                className="form-control"

                                name="oldPassword"

                                value={formData.oldPassword}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">

                                New Password

                            </label>

                            <input

                                type="password"

                                className="form-control"

                                name="newPassword"

                                value={formData.newPassword}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label fw-semibold">

                                Confirm New Password

                            </label>

                            <input

                                type="password"

                                className="form-control"

                                name="confirmPassword"

                                value={formData.confirmPassword}

                                onChange={handleChange}

                            />

                        </div>

                        <button

                            type="submit"

                            className="btn w-100 fw-bold"

                            style={{

                                background: "#febd69",
                                color: "#111"

                            }}

                        >

                            Change Password

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default ChangePassword;
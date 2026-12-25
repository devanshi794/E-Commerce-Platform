import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        password: "",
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

        console.log("Button Clicked");
        console.log(formData);

        const {

            name,
            email,
            password,
            confirmPassword

        } = formData;

        if (!name || !email || !password || !confirmPassword) {

            toast.error("All fields are required");
            return;

        }

        if (password !== confirmPassword) {

            toast.error("Passwords do not match");
            return;

        }

        try {

            console.log("Sending Request...");

            const res = await axiosInstance.post("/auth/register", {

                name,
                email,
                password

            });

            console.log("Response :", res.data);

            toast.success(res.data.message);

            navigate("/login");

        }

        catch (error) {

            console.log("Error :", error);

            console.log("Response :", error.response);

            console.log("Data :", error.response?.data);

            toast.error(

                error.response?.data?.message ||

                error.message ||

                "Registration Failed"

            );

        }

    };

    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background: "#131921"
            }}
        >

            <div
                className="card shadow-lg border-0"
                style={{
                    width: "420px",
                    borderRadius: "15px"
                }}
            >

                <div className="card-body p-4">

                    <h2
                        className="text-center fw-bold mb-4"
                        style={{
                            color: "#131921"
                        }}
                    >
                        Register
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">

                                Full Name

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

                        <div className="mb-3">

                            <label className="form-label fw-semibold">

                                Email

                            </label>

                            <input

                                type="email"

                                className="form-control"

                                name="email"

                                value={formData.email}

                                onChange={handleChange}

                                required

                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">

                                Password

                            </label>

                            <input

                                type="password"

                                className="form-control"

                                name="password"

                                value={formData.password}

                                onChange={handleChange}

                                required

                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label fw-semibold">

                                Confirm Password

                            </label>

                            <input

                                type="password"

                                className="form-control"

                                name="confirmPassword"

                                value={formData.confirmPassword}

                                onChange={handleChange}

                                required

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

                            Create Account

                        </button>

                    </form>

                    <hr />

                    <div className="text-center">

                        <p className="mb-2">

                            Already have an account?

                        </p>

                        <Link

                            to="/login"

                            className="text-decoration-none fw-bold"

                        >

                            Login

                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Register;
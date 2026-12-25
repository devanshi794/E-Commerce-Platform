import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const { email, password } = formData;

        if (!email || !password) {

            return toast.error("Email and Password are required");

        }

        try {

            const res = await axiosInstance.post("/auth/login", {

                email,
                password

            });

            console.log("LOGIN RESPONSE:", res.data);

            localStorage.setItem("token", res.data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            console.log("TOKEN SAVED:", localStorage.getItem("token"));
            console.log("USER SAVED:", localStorage.getItem("user"));

            toast.success(res.data.message);

            navigate("/");

            window.location.reload();

        }

        catch (error) {

            console.log("LOGIN ERROR:", error.response);

            toast.error(
                error.response?.data?.message ||
                "Login Failed"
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
                    width: "400px",
                    borderRadius: "15px"
                }}
            >

                <div className="card-body p-4">

                    <h2
                        className="text-center fw-bold mb-4"
                        style={{ color: "#131921" }}
                    >
                        Login
                    </h2>

                    <form onSubmit={handleSubmit}>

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
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={formData.password}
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
                            Login
                        </button>

                    </form>

                    <hr />

                    <div className="text-center">

                        <p className="mb-2">
                            New to Amazon?
                        </p>

                        <Link
                            to="/register"
                            className="text-decoration-none fw-bold"
                        >
                            Create your Amazon Account
                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Login;
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    FaUserCircle,
    FaKey,
    FaSignOutAlt,
    FaEnvelope,
    FaPhoneAlt
} from "react-icons/fa";

const Profile = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    useEffect(() => {

        const userData = localStorage.getItem("user");

        if (userData) {

            setUser(JSON.parse(userData));

        }

    }, []);

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center py-5"
            style={{
                minHeight: "80vh"
            }}
        >

            <div
                className="card shadow border-0"
                style={{
                    maxWidth: "500px",
                    width: "100%",
                    borderRadius: "18px",
                    overflow: "hidden"
                }}
            >

                {/* Header */}

                <div
                    style={{
                        background: "#131921",
                        padding: "30px 20px",
                        textAlign: "center"
                    }}
                >

                    <FaUserCircle
                        size={80}
                        color="#fff"
                    />

                    <h2
                        className="text-white fw-bold mt-3 mb-0"
                    >
                        {user?.name}
                    </h2>

                </div>

                {/* Body */}

                <div className="p-4">

                    <div
                        className="border rounded-4 p-3 mb-3"
                        style={{
                            background: "#fafafa"
                        }}
                    >

                        <div className="d-flex align-items-center">

                            <FaEnvelope
                                size={24}
                                color="#d99009"
                            />

                            <div className="ms-3">

                                <small className="text-muted">
                                    Email
                                </small>

                                <h5
                                    className="fw-bold mb-0"
                                    style={{
                                        fontSize: "18px"
                                    }}
                                >
                                    {user?.email}
                                </h5>

                            </div>

                        </div>

                    </div>

                    <Link
                        to="/change-password"
                        className="btn w-100 fw-bold mb-3"
                        style={{
                            border: "1px solid #131921",
                            borderRadius: "12px",
                            padding: "12px"
                        }}
                    >

                        <FaKey
                            className="me-2"
                            color="#f5b301"
                        />

                        Change Password

                    </Link>

                    <button
                        onClick={handleLogout}
                        className="btn btn-danger fw-bold w-100"
                        style={{
                            borderRadius: "12px",
                            padding: "12px"
                        }}
                    >

                        <FaSignOutAlt className="me-2" />

                        Logout

                    </button>

                </div>

            </div>

        </div>

    );

};

export default Profile;
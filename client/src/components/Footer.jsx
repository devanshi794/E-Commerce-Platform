import React from "react";
import logo from "../assets/amazon-logo.png";

const Footer = () => {
    return (
        <footer
            style={{
                background: "#232f3e",
                color: "#ffffff",
            }}
        >

            {/* Upper Footer */}

            <div
                className="container"
                style={{
                    padding: "40px 30px 20px",
                }}
            >
                <div className="row">

                    {/* Column 1 */}

                    <div className="col-md-3" style={{ fontSize: "14px" }}>

                        <h5
                            style={{
                                fontWeight: "bold",
                                marginBottom: "20px",
                            }}
                        >
                            Get to Know Us
                        </h5>

                        <p>About Us</p>
                        <p>Careers</p>
                        <p>Press Releases</p>
                        <p>Our Services</p>

                    </div>

                    {/* Column 2 */}

                    <div className="col-md-3" style={{ fontSize: "14px" }}>

                        <h5
                            style={{
                                fontWeight: "bold",
                                marginBottom: "20px",
                            }}
                        >
                            Connect with Us
                        </h5>

                        <p>Facebook</p>
                        <p>Instagram</p>
                        <p>Twitter</p>
                        <p>LinkedIn</p>

                    </div>

                    {/* Column 3 */}

                    <div className="col-md-3" style={{ fontSize: "14px" }}>

                        <h5
                            style={{
                                fontWeight: "bold",
                                marginBottom: "20px",
                            }}
                        >
                            Make Money with Us
                        </h5>

                        <p>Sell Products</p>
                        <p>Affiliate Program</p>
                        <p>Advertise Products</p>
                        <p>Become a Seller</p>
                        <p>Business Account</p>

                    </div>

                    {/* Column 4 */}

                    <div className="col-md-3" style={{ fontSize: "14px" }}>

                        <h5
                            style={{
                                fontWeight: "bold",
                                marginBottom: "20px",
                            }}
                        >
                            Let Us Help You
                        </h5>

                        <p>Your Account</p>
                        <p>Returns Centre</p>
                        <p>Privacy Policy</p>
                        <p>Help</p>
                        <p>Contact Us</p>

                    </div>

                </div>
            </div>

            <hr
                style={{
                    borderColor: "#3a4553",
                    margin: 0,
                }}
            />

            {/* Middle Footer */}

            <div
                className="container"
                style={{
                    padding: "12px 0",
                }}
            >

                <div
                    className="d-flex justify-content-center align-items-center flex-wrap"
                    style={{
                        gap: "20px",
                    }}
                >

                    <img
                        src={logo}
                        alt="Amazon Logo"
                        style={{
                            width: "120px",
                            height: "auto",
                        }}
                    />

                    <button
                        className="btn btn-outline-light"
                        style={{
                            borderRadius: "4px",
                            padding: "8px 18px",
                            fontSize: "14px",
                        }}
                    >
                        🌐 English
                    </button>

                    <button
                        className="btn btn-outline-light"
                        style={{
                            borderRadius: "4px",
                            padding: "8px 18px",
                            fontSize: "14px",
                        }}
                    >
                        🇮🇳 India
                    </button>

                </div>

            </div>

            <hr
                style={{
                    borderColor: "#3a4553",
                    margin: 0,
                }}
            />

            {/* Bottom Footer */}

            <div
                style={{
                    background: "#131A22",
                    padding: "40px 0",
                }}
            >

                <div className="container">

                    <div className="row text-white">

                        <div className="col-md-3 mb-4">

                            <h6>AbeBooks</h6>

                            <small style={{ color: "#cccccc" }}>
                                Books, Art
                                <br />
                                & Collectibles
                            </small>

                            <br />
                            <br />

                            <h6>Shopbop</h6>

                            <small style={{ color: "#cccccc" }}>
                                Designer
                                <br />
                                Fashion Brands
                            </small>

                        </div>

                        <div className="col-md-3 mb-4">

                            <h6>Amazon Web Services</h6>

                            <small style={{ color: "#cccccc" }}>
                                Scalable Cloud
                                <br />
                                Computing Services
                            </small>

                            <br />
                            <br />

                            <h6>Amazon Business</h6>

                            <small style={{ color: "#cccccc" }}>
                                Everything For
                                <br />
                                Your Business
                            </small>

                        </div>

                        <div className="col-md-3 mb-4">

                            <h6>Audible</h6>

                            <small style={{ color: "#cccccc" }}>
                                Download
                                <br />
                                Audio Books
                            </small>

                            <br />
                            <br />

                            <h6>Amazon Music</h6>

                            <small style={{ color: "#cccccc" }}>
                                Stream Millions
                                <br />
                                of Songs
                            </small>

                        </div>

                        <div className="col-md-3 mb-4">

                            <h6>IMDb</h6>

                            <small style={{ color: "#cccccc" }}>
                                Movies, TV
                                <br />
                                & Celebrities
                            </small>

                        </div>

                    </div>

                    <hr
                        style={{
                            borderColor: "#333",
                            margin: "25px 0",
                        }}
                    />

                    <div
                        className="text-center"
                        style={{
                            color: "#ffffff",
                            fontSize: "14px",
                        }}
                    >

                        <p style={{ marginBottom: "8px" }}>
                            Conditions of Use &nbsp; | &nbsp;
                            Privacy Notice &nbsp; | &nbsp;
                            Interest-Based Ads
                        </p>

                        <p style={{ color: "#cccccc" }}>
                            © 2026 Amazon Clone. All Rights Reserved.
                        </p>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
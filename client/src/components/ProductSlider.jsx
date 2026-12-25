import React from "react";
import slider1 from "../assets/slider1.jpg";
import slider2 from "../assets/slider2.jpg";
import slider3 from "../assets/slider3.jpg";

const ProductSlider = () => {

    return (

        <div
            id="productSlider"
            className="carousel slide carousel-fade"
            data-bs-ride="carousel"
            data-bs-interval="3000"
        >

            <div className="carousel-indicators">

                <button
                    type="button"
                    data-bs-target="#productSlider"
                    data-bs-slide-to="0"
                    className="active"
                ></button>

                <button
                    type="button"
                    data-bs-target="#productSlider"
                    data-bs-slide-to="1"
                ></button>

                <button
                    type="button"
                    data-bs-target="#productSlider"
                    data-bs-slide-to="2"
                ></button>

            </div>

            <div className="carousel-inner">

                <div className="carousel-item active">

                    <img
                        src={slider1}
                        alt="slider 1"
                        className="d-block w-100"
                        style={{
                            width: "100%",
                            height: "auto",
                            objectFit: "cover"
                        }}
                    />

                </div>

                <div className="carousel-item">

                    <img
                        src={slider2}
                        alt="slider 2"
                        className="d-block w-100"
                        style={{
                            width: "100%",
                            height: "auto",
                            objectFit: "cover"
                        }}
                    />

                </div>

                <div className="carousel-item">

                    <img
                        src={slider3}
                        alt="slider 3"
                        className="d-block w-100"
                        style={{
                            width: "100%",
                            height: "auto",
                            objectFit: "contain"
                        }}
                    />

                </div>

            </div>

            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#productSlider"
                data-bs-slide="prev"
            >

                <span className="carousel-control-prev-icon"></span>

            </button>

            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#productSlider"
                data-bs-slide="next"
            >

                <span className="carousel-control-next-icon"></span>

            </button>

        </div>

    );

};

export default ProductSlider;
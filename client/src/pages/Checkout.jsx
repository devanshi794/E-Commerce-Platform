import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Checkout = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const [cartItems, setCartItems] = useState([]);

    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [pincode, setPincode] = useState("");

    const [paymentMethod, setPaymentMethod] = useState("COD");

    const getCart = async () => {

        try {

            const res = await axiosInstance.get("/cart");

            if (res.data.cart) {

                const items = res.data.cart.items.map((item) => ({

                    ...item.product,
                    qty: item.qty,
                    price: item.price

                }));

                setCartItems(items);

            }

        }

        catch {

            toast.error("Failed to load cart");

        }

    };

    useEffect(() => {

        if (location.state?.product) {

            setCartItems([
                {
                    ...location.state.product,
                    qty: location.state.qty || 1,
                    isBuyNow: true
                }
            ]);

        }

        else {

            getCart();

        }

    }, [location]);

    const subtotal = cartItems.reduce(

        (total, item) =>

            total +

            (

                (

                    item.discountPrice > 0

                        ? item.discountPrice

                        : item.price

                ) * item.qty

            ),

        0

    );

    const deliveryCharge = subtotal > 500 ? 0 : 50;

    const taxAmount = Math.round(subtotal * 0.05);

    const totalAmount =
        subtotal +
        deliveryCharge +
        taxAmount;

    const placeOrder = async () => {

        if (

            !fullName ||
            !phone ||
            !address ||
            !city ||
            !state ||
            !pincode

        ) {

            return toast.error("Please Fill All Address Details");

        }

        try {

            const orderData = {

                shippingAddress: {

                    fullName,
                    phone,
                    address,
                    city,
                    state,
                    pincode,
                    country: "India"

                },

                paymentMethod,
                taxAmount,
                deliveryCharge,
                totalAmount

            };

            if (

                cartItems.length === 1 &&
                cartItems[0].isBuyNow

            ) {

                orderData.buyNowProduct = {

                    ...cartItems[0],
                    qty: cartItems[0].qty

                };

            }

            // ================= COD =================

            if (paymentMethod === "COD") {

                const res = await axiosInstance.post(

                    "/order/place",

                    orderData

                );

                toast.success(res.data.message);

                navigate("/order-success", {

                    state: {

                        order: res.data.order

                    }

                });

                return;

            }

            // ================= ONLINE PAYMENT =================

            const razorpayOrder = await axiosInstance.post(

                "/order/create-razorpay-order",

                {

                    amount: totalAmount

                }

            );

            const options = {

                key: import.meta.env.VITE_RAZORPAY_KEY_ID,

                amount: razorpayOrder.data.order.amount,

                currency: razorpayOrder.data.order.currency,

                order_id: razorpayOrder.data.order.id,

                name: "My Ecommerce",

                description: "Product Purchase",

                handler: async function (response) {

                    try {

                        const verify = await axiosInstance.post(
                            "/order/verify-payment",
                            {
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,

                                orderData: {
                                    ...orderData,

                                    buyNowProduct:
                                        cartItems.length === 1 &&
                                            cartItems[0].isBuyNow
                                            ? {
                                                ...cartItems[0],
                                                qty: cartItems[0].qty
                                            }
                                            : undefined
                                }
                            }
                        );

                        toast.success("Payment Successful");

                        navigate("/order-success", {

                            state: {

                                order: verify.data.order

                            }

                        });

                    }

                    catch (error) {

                        toast.error(

                            error.response?.data?.message ||

                            "Payment Verification Failed"

                        );

                    }

                },

                prefill: {

                    name: fullName,

                    contact: phone

                },

                theme: {

                    color: "#d99009"

                }

            };

            const rzp = new window.Razorpay(options);

            rzp.open();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Payment Failed"

            );

        }

    };

    return (

        <div
            className="container py-5"
            style={{
                maxWidth: "1200px"
            }}
        >

            <div className="row g-4">

                <div className="col-lg-8">

                    <div
                        className="card border-0 shadow-sm"
                        style={{
                            borderRadius: "12px"
                        }}
                    >

                        <div className="card-body p-4">

                            <h3 className="fw-bold mb-4">
                                Shipping Address
                            </h3>

                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-semibold">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Full Name"
                                        value={fullName}
                                        onChange={(e) =>
                                            setFullName(e.target.value)
                                        }
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-semibold">
                                        Phone Number
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Phone Number"
                                        value={phone}
                                        onChange={(e) =>
                                            setPhone(e.target.value)
                                        }
                                    />

                                </div>

                                <div className="col-12 mb-3">

                                    <label className="form-label fw-semibold">
                                        Address
                                    </label>

                                    <textarea
                                        rows="4"
                                        className="form-control"
                                        placeholder="Enter Complete Address"
                                        value={address}
                                        onChange={(e) =>
                                            setAddress(e.target.value)
                                        }
                                    />

                                </div>

                                <div className="col-md-4 mb-3">

                                    <label className="form-label fw-semibold">
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={city}
                                        onChange={(e) =>
                                            setCity(e.target.value)
                                        }
                                    />

                                </div>

                                <div className="col-md-4 mb-3">

                                    <label className="form-label fw-semibold">
                                        State
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={state}
                                        onChange={(e) =>
                                            setState(e.target.value)
                                        }
                                    />

                                </div>

                                <div className="col-md-4 mb-4">

                                    <label className="form-label fw-semibold">
                                        Pincode
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={pincode}
                                        onChange={(e) =>
                                            setPincode(e.target.value)
                                        }
                                    />

                                </div>

                            </div>

                            <hr className="my-4" />

                            <h4 className="fw-bold mb-3">
                                Payment Method
                            </h4>

                            <div className="form-check mb-3">

                                <input
                                    className="form-check-input"
                                    type="radio"
                                    value="COD"
                                    checked={paymentMethod === "COD"}
                                    onChange={(e) =>
                                        setPaymentMethod(e.target.value)
                                    }
                                />

                                <label className="form-check-label">
                                    Cash On Delivery
                                </label>

                            </div>

                            <div className="form-check">

                                <input
                                    className="form-check-input"
                                    type="radio"
                                    value="Online"
                                    checked={paymentMethod === "Online"}
                                    onChange={(e) =>
                                        setPaymentMethod(e.target.value)
                                    }
                                />

                                <label className="form-check-label">
                                    Online Payment
                                </label>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="col-lg-4">

                    <div
                        className="card border-0 shadow-sm sticky-top"
                        style={{
                            borderRadius: "12px",
                            top: "20px"
                        }}
                    >

                        <div className="card-body p-4">

                            <h2 className="fw-bold mb-4">
                                Order Summary
                            </h2>

                            <hr />

                            <div className="d-flex justify-content-between mb-3">

                                <span>Subtotal</span>

                                <strong>₹{subtotal}</strong>

                            </div>

                            <div className="d-flex justify-content-between mb-3">

                                <span>Delivery Charge</span>

                                <strong>
                                    {deliveryCharge === 0
                                        ? "FREE"
                                        : `₹${deliveryCharge}`}
                                </strong>

                            </div>

                            <div className="d-flex justify-content-between mb-3">

                                <span>Tax</span>

                                <strong>₹{taxAmount}</strong>

                            </div>

                            <hr />

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <h3>Total</h3>

                                <h2
                                    style={{
                                        color: "#d99009",
                                        fontWeight: "700"
                                    }}
                                >
                                    ₹{totalAmount}
                                </h2>

                            </div>

                            <button
                                className="btn w-100 fw-bold"
                                onClick={placeOrder}
                                style={{
                                    background: "#d99009",
                                    color: "#fff",
                                    borderRadius: "10px",
                                    padding: "12px",
                                    border: "none",
                                    fontSize: "18px"
                                }}
                            >
                                Place Order
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Checkout;
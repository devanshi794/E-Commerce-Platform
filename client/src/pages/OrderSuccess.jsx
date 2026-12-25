import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const OrderSuccess = () => {

    const invoiceRef = useRef();

    const downloadInvoice = async () => {

        const canvas = await html2canvas(invoiceRef.current);

        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");

        const pdfWidth = pdf.internal.pageSize.getWidth();

        const pdfHeight =
            (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(
            imgData,
            "PNG",
            0,
            0,
            pdfWidth,
            pdfHeight
        );

        pdf.save("Invoice.pdf");

    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center py-5"
            style={{
                minHeight: "90vh"
            }}
        >

            <div
                ref={invoiceRef}
                className="card shadow-lg border-0 text-center p-5"
                style={{
                    maxWidth: "600px",
                    width: "100%",
                    borderRadius: "16px"
                }}
            >

                <div className="mb-3">

                    <FaCheckCircle
                        size={70}
                        color="#16a34a"
                    />

                </div>

                <h2
                    className="fw-bold text-success"
                    style={{
                        fontSize: "30px"
                    }}
                >
                    Order Placed Successfully!
                </h2>

                <p
                    className="text-muted mt-3"
                    style={{
                        fontSize: "17px"
                    }}
                >
                    Thank you for shopping with Amazon.
                    <br />
                    Your order has been placed successfully.
                </p>

                <hr className="my-4" />

                <div>

                    <h5 className="fw-bold">

                        Invoice No :

                        <span className="text-primary ms-2">
                            INV-1785041119127
                        </span>

                    </h5>

                    <h5 className="fw-bold mt-3">

                        Payment :

                        <span className="text-dark ms-2">
                            Cash On Delivery
                        </span>

                    </h5>

                </div>

                <div className="mt-4">

                    <button
                        className="btn btn-success fw-bold"
                        style={{
                            padding: "10px 25px",
                            borderRadius: "8px",
                            fontSize: "16px"
                        }}
                        onClick={downloadInvoice}
                    >
                        ⬇ Download Invoice
                    </button>

                </div>

                <div className="mt-4">

                    <Link
                        to="/"
                        className="btn btn-dark fw-bold px-4 py-2"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </div>

        </div>

    );

};

export default OrderSuccess;
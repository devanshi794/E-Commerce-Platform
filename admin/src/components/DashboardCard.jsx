import React from "react";

const DashboardCard = ({
    title,
    value,
    icon,
    color
}) => {

    return (

        <div
            className="card shadow-sm border-0"
            style={{ borderRadius: "12px" }}
        >

            <div className="card-body d-flex justify-content-between align-items-center">

                <div>

                    <h6 className="text-muted">
                        {title}
                    </h6>

                    <h2 className="fw-bold">
                        {value}
                    </h2>

                </div>

                <div
                    style={{
                        fontSize: "40px",
                        color
                    }}
                >
                    {icon}
                </div>

            </div>

        </div>

    );

};

export default DashboardCard;
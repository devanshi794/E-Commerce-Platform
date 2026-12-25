import { NavLink } from "react-router-dom";
import {
    FaTachometerAlt,
    FaBoxOpen,
    FaList,
    FaShoppingCart,
    FaUsers,
    FaStar,
} from "react-icons/fa";

const Sidebar = () => {

    const menus = [

        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <FaTachometerAlt />
        },

        {
            name: "Products",
            path: "/products",
            icon: <FaBoxOpen />
        },

        {
            name: "Categories",
            path: "/categories",
            icon: <FaList />
        },

        {
            name: "Orders",
            path: "/orders",
            icon: <FaShoppingCart />
        },

        {
            name: "Users",
            path: "/users",
            icon: <FaUsers />
        },

        {
            name: "Reviews",
            path: "/reviews",
            icon: <FaStar />
        },

    ];

    return (

        <div
            className="bg-dark text-white p-3"
            style={{
                width: "260px",
                minHeight: "100vh"
            }}
        >

            <h3 className="text-center mb-4">
                Amazon Admin
            </h3>

            {

                menus.map((menu) => (

                    <NavLink

                        key={menu.path}

                        to={menu.path}

                        className={({ isActive }) =>
                            `d-flex align-items-center text-decoration-none p-3 mb-2 rounded ${isActive ? "bg-primary text-white" : "text-light"}`
                        }

                    >

                        <span className="me-3">

                            {menu.icon}

                        </span>

                        {menu.name}

                    </NavLink>

                ))

            }

        </div>

    );

};

export default Sidebar;
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Categories from "./pages/Categories";
import AddCategory from "./pages/AddCategory";
import EditCategory from "./pages/EditCategory";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import Reviews from "./pages/Reviews";
import OrderDetails from "./pages/OrderDetails";

function App() {

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1 bg-light">

                <Topbar />

                <div className="p-4">

                    <Routes>

                        <Route
                            path="/"
                            element={<Navigate to="/dashboard" replace />}
                        />

                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/products"
                            element={<Products />}
                        />

                        <Route
                            path="/add-product"
                            element={<AddProduct />}
                        />

                        <Route
                            path="/edit-product/:id"
                            element={<EditProduct />}
                        />

                        <Route
                            path="/categories"
                            element={<Categories />}
                        />

                        <Route
                            path="/add-category"
                            element={<AddCategory />}
                        />

                        <Route
                            path="/edit-category/:id"
                            element={<EditCategory />}
                        />

                        <Route
                            path="/orders"
                            element={<Orders />}
                        />

                        <Route
                            path="/order/:id"
                            element={<OrderDetails />}
                        />

                        <Route
                            path="/users"
                            element={<Users />}
                        />

                        <Route
                            path="/reviews"
                            element={<Reviews />}
                        />

                    </Routes>

                </div>

            </div>

        </div>

    );

}

export default App;
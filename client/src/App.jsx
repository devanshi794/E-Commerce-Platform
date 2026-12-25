import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChangePassword from "./pages/ChangePassword";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import MyOrders from "./pages/MyOrders";
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetails from "./pages/OrderDetails";
import Checkout from "./pages/Checkout";

const App = () => {

    const location = useLocation();

    const hideLayout =
        location.pathname === "/login" ||
        location.pathname === "/register";

    return (

        <>

            {!hideLayout && <Header />}

            {!hideLayout && <Navbar />}

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/products/all" element={<Home />} />

                <Route path="/products/:category" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/change-password" element={<ChangePassword />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/cart" element={<Cart />} />

                <Route path="/wishlist" element={<Wishlist />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/my-orders" element={<MyOrders />} />

                <Route path="/order-success" element={<OrderSuccess />} />

                <Route path="/order-details/:id" element={<OrderDetails />} />

                <Route path="/checkout" element={<Checkout />} />

            </Routes>

            {!hideLayout && <Footer />}

        </>

    );

};

export default App;
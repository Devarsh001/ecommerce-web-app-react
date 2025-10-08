import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const [cartCount, setCartCount] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    // ✅ Load cart count initially
    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartCount(cart.length);
    }, []);

    // ✅ Update cart count on events
    useEffect(() => {
        const handleCartUpdate = () => {
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            setCartCount(cart.length);
        };

        window.addEventListener("cartUpdated", handleCartUpdate);
        window.addEventListener("storage", handleCartUpdate);

        return () => {
            window.removeEventListener("cartUpdated", handleCartUpdate);
            window.removeEventListener("storage", handleCartUpdate);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        alert("Logged out successfully!");
        navigate("/");
        window.location.reload();
    };

    return (
        <header className="bg-gray-900 text-white p-4 sticky top-0 z-50 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-xl font-bold">
                    E-Shop
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-4">
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/blog">Blogs</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>

                    {/* Cart */}
                    <Link to="/cart" className="relative">
                        <FaShoppingCart size={20} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1.5">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <button
                            onClick={handleLogout}
                            className="bg-red-600 px-3 py-1 rounded"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link to="/login" className="bg-blue-900 px-3 py-1 rounded">
                            Login
                        </Link>
                    )}
                </nav>

                {/* Mobile Menu Button */}  
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Sidebar Menu (Mobile) */}
            <div
                className={`fixed top-0 right-0 h-full w-64 bg-gray-800 text-white shadow-lg transform transition-transform duration-300 z-40 ${menuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="p-4 flex justify-between items-center border-b border-gray-700">
                    <h2 className="text-lg font-bold">Menu</h2>
                    <button onClick={() => setMenuOpen(false)}>
                        <FaTimes className="text-xl" />
                    </button>
                </div>

                <nav className="flex flex-col space-y-4 p-4">
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
                    <Link to="/blog" onClick={() => setMenuOpen(false)}>Blogs</Link>
                    <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

                    {/* Cart */}
                    <Link to="/cart" className="relative flex" onClick={() => setMenuOpen(false)}>
                        {cartCount > 0 && (
                            <span className="absolute -top-2 right-0 bg-red-600 text-white text-xs rounded-full px-1.5">
                                {cartCount}
                            </span>
                        )}
                        <span className="ml-2">Cart</span>
                        <FaShoppingCart size={20} />
                    </Link>

                    {user ? (
                        <button
                            onClick={() => {
                                handleLogout();
                                setMenuOpen(false);
                            }}
                            className="bg-red-600 px-3 py-1 rounded mt-4"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            onClick={() => setMenuOpen(false)}
                            className="bg-blue-900 px-3 py-1 rounded mt-4"
                        >
                            Login
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;

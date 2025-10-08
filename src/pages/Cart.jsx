import { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(storedCart);
    }, []);

    const updateCart = (updatedCart) => {
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("cartUpdated")); // 🔔 notify Header
    };

    const removeItem = (id) => {
        const updatedCart = cart.filter((item) => item.id !== id);
        updateCart(updatedCart);
    };

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleCheckout = () => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            // ✅ Not logged in → redirect to login
            alert("Please login to proceed with checkout.");
            navigate("/login");
        } else {
            // ✅ Logged in → go to checkout
            navigate("/checkout");
        }
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">🛒 Your Shopping Cart</h1>

            {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-80 text-center">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
                        alt="Empty cart"
                        className="w-32 mb-4 opacity-70"
                    />
                    <p className="text-lg text-gray-600 mb-4">Your cart is empty. Start shopping now!</p>
                    <Link
                        to="/"
                        className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow transition"
                    >
                        Browse Products
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Left side → Cart Items */}
                    <div className="md:col-span-2 space-y-4">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center bg-white shadow-md rounded-xl p-4 border hover:shadow-lg transition"
                            >
                                {/* Product Image (clickable) */}
                                <Link to={`/products/${item.id}`}>
                                    <img src={item.image} alt={item.name} className="rounded-md" />
                                </Link>

                                <Link to={`/products/${item.id}`} className="ml-4 flex-1 cursor-pointer hover:underline">
                                    <h2>{item.name}</h2>
                                    <p>{item.description || "No description available"}</p>
                                    <p>₹{item.price}</p>
                                </Link>

                                {/* Quantity + Actions */}
                                <div className="flex items-center gap-3">
                                    <button
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                        onClick={() =>
                                            updateCart(
                                                cart.map((p) =>
                                                    p.id === item.id && p.quantity > 1
                                                        ? { ...p, quantity: p.quantity - 1 }
                                                        : p
                                                )
                                            )
                                        }
                                    >
                                        -
                                    </button>
                                    <span className="px-3">{item.quantity}</span>
                                    <button
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                        onClick={() =>
                                            updateCart(
                                                cart.map((p) =>
                                                    p.id === item.id
                                                        ? { ...p, quantity: p.quantity + 1 }
                                                        : p
                                                )
                                            )
                                        }
                                    >
                                        +
                                    </button>

                                    {/* Remove Button */}
                                    <button
                                        className="ml-4 text-red-600 hover:text-red-800 font-medium"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        <FaTrash size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Right side → Summary */}
                    <div className="bg-white shadow-md rounded-xl p-6 border h-fit sticky top-6">
                        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-medium">₹{total}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Shipping</span>
                            <span className="font-medium">₹50</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t pt-2">
                            <span>Total</span>
                            <span>₹{total + 50}</span>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full text-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg mt-6 shadow transition"
                        >
                            Proceed to Checkout →
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;

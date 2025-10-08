import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        zip: "",
        payment: "cod",
    });

    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(cart);

        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        setTotal(totalPrice);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newOrder = {
            id: Date.now(), // unique order id
            ...formData,
            items: cartItems,
            productNames: cartItems.map(item => item.name),
            total,
            date: new Date().toISOString()
        };

        try {
            // Save to json-server
            await fetch("http://localhost:5000/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newOrder)
            });

            alert("Order placed successfully!");

            // Clear cart after order
            localStorage.removeItem("cart");
            setCartItems([]);
            setTotal(0);
        } catch (error) {
            console.error("Error saving order:", error);
        }

        navigate("/thankyou");
    };

    return (
        <main className="container mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6">Checkout</h1>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Billing Details */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Billing Details</h2>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required className="w-full border rounded-lg px-3 py-2 mb-4" />
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required className="w-full border rounded-lg px-3 py-2 mb-4" />
                    <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Address" required className="w-full border rounded-lg px-3 py-2 mb-4" />
                    <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" required className="w-full border rounded-lg px-3 py-2 mb-4" />
                    <input type="text" name="zip" value={formData.zip} onChange={handleChange} placeholder="ZIP Code" required className="w-full border rounded-lg px-3 py-2 mb-4" />
                </div>

                {/* Order Summary */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                    <div className="border rounded-lg p-4 mb-6">
                        {cartItems.length > 0 ? (
                            <>
                                {cartItems.map((item, index) => (
                                    <div key={index} className="flex justify-between mb-2">
                                        <span>{item.name} x {item.quantity}</span>
                                        <span>₹{item.price * item.quantity}</span>
                                    </div>
                                ))}
                                <hr className="my-2" />
                                <div className="flex justify-between font-bold">
                                    <span>Total:</span>
                                    <span>₹{total}</span>
                                </div>
                            </>
                        ) : (
                            <p className="text-gray-700">Your cart is empty.</p>
                        )}
                    </div>

                    {/* Payment Method */}
                    <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
                    <div className="space-y-2 mb-6">
                        <label className="flex items-center">
                            <input type="radio" name="payment" value="cod" checked={formData.payment === "cod"} onChange={handleChange} className="mr-2" /> Cash on Delivery
                        </label>
                        <label className="flex items-center">
                            <input type="radio" name="payment" value="card" checked={formData.payment === "card"} onChange={handleChange} className="mr-2" /> Credit/Debit Card
                        </label>
                    </div>

                    <button type="submit" className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-700 w-full">
                        Place Order
                    </button>
                </div>
            </form>
        </main>
    );
};

export default Checkout;

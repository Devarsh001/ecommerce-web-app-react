import React from "react";
import { Link } from "react-router-dom";

const Thankyou = () => {
    return (
        <div className="flex flex-col items-center justify-center h-[80vh] text-center">
            <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Thank You!</h1>
            <p className="text-lg mb-6">Your order has been placed successfully.</p>

            <div className="space-x-4">
                <Link to="/" className="bg-blue-900 text-white px-4 py-2 rounded">
                    Continue Shopping
                </Link>
                {/* <Link to="/orders" className="bg-gray-600 text-white px-4 py-2 rounded">
                    View Orders
                </Link> */}
            </div>
        </div>
    );
};

export default Thankyou;

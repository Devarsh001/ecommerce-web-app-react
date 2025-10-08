import React from "react";

const FAQ = () => {
    return (
        <>
            <main className="container mx-auto px-4 py-10">
                <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>

                <div className="space-y-6">
                    <div>
                        <h2 className="text-xl font-semibold">1. How can I track my order?</h2>
                        <p className="text-gray-700">You can track your order from the "Order Tracking" page by entering your order ID.</p>
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold">2. What is your return policy?</h2>
                        <p className="text-gray-700">We offer a 7-day return policy on all items. Please visit the "Shipping & Returns" page for details.</p>
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold">3. How can I contact support?</h2>
                        <p className="text-gray-700">You can reach out to us from the "Contact" page or email support@eshop.com.</p>
                    </div>
                </div>
            </main>
        </>
    );
};

export default FAQ;

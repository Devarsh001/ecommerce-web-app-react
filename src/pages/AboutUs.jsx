import React from "react";

const AboutUs = () => {
    return (
        <>
            <main className="bg-gray-50">
                {/* Hero Section */}
                <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
                    <div className="container mx-auto px-6 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
                        <p className="text-lg md:text-xl max-w-2xl mx-auto">
                            Discover who we are, what drives us, and why thousands of
                            customers trust <span className="font-semibold">E-Shop</span>.
                        </p>
                    </div>
                </section>

                {/* Content Section */}
                <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Welcome to <span className="font-semibold">E-Shop</span>, your
                            one-stop destination for fashion, electronics, and home
                            essentials.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Our mission is simple: to provide top-quality products at
                            unbeatable prices, backed by excellent customer service.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We aim to make shopping easier, smarter, and more enjoyable for
                            everyone. With a growing community of loyal customers, we’re
                            building something truly special.
                        </p>
                    </div>

                    {/* Right Image / Illustration */}
                    <div className="flex justify-center">
                        <img
                            src="https://img.freepik.com/free-vector/shopping-concept-illustration_114360-1193.jpg"
                            alt="About E-Shop"
                            className="rounded-2xl shadow-lg w-full md:w-4/5"
                        />
                    </div>
                </section>

                {/* Mission Statement */}
                <section className="bg-indigo-50 py-12">
                    <div className="container mx-auto px-6 text-center">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            At <span className="font-semibold">E-Shop</span>, our mission is
                            to deliver convenience and value through curated products,
                            seamless shopping experiences, and trustworthy support.
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
};

export default AboutUs;

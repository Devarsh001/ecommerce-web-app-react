import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [hoveredStar, setHoveredStar] = useState(0); // ⭐ for hover effect
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:5000/products/${Number(id)}`)
            .then((res) => setProduct(res.data))
            .catch((err) => console.error(err));
    }, [id]);

    const handleAddToCart = () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existingIndex = cart.findIndex(item => item.id === product.id);

        if (existingIndex !== -1) {
            cart[existingIndex].quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        toast.success(`${product.name} added to cart 🛒`);
        navigate("/cart");
    };

    // ⭐ Calculate average rating
    const averageRating = product?.ratings?.length
        ? product.ratings.reduce((sum, r) => sum + r, 0) / product.ratings.length
        : 0;

    // ⭐ Handle click rating
    const handleRatingClick = async (rating) => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            toast.error("Please login to give a rating!");
            navigate("/login"); // redirect to login
            return;
        }

        try {
            const updatedRatings = [...(product.ratings || []), rating];
            const updatedProduct = { ...product, ratings: updatedRatings };

            await axios.put(`http://localhost:5000/products/${product.id}`, updatedProduct);
            setProduct(updatedProduct);
            toast.success(`You rated ${rating} ⭐`);
        } catch (err) {
            console.error(err);
            toast.error("Failed to submit rating");
        }
    };


    if (!product) return <p className="text-center mt-10">Loading...</p>;

    return (
        <div className="p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: Product Image */}
            <div className="flex justify-center">
                {product.modelPath ? (
                    <model-viewer
                        src={product.modelPath}
                        alt={product.name}
                        camera-controls
                        auto-rotate
                        style={{ width: "320px", height: "320px" }}
                    ></model-viewer>
                ) : (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-80 h-80 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform"
                    />
                )}
            </div>

            {/* Right: Product Info */}
            <div>
                <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                <p className="text-2xl text-green-700 font-semibold mb-4">₹{product.price}</p>

                {/* ⭐ Show dynamic rating */}
                <div className="flex items-center mb-4">
                    {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={i < Math.round(averageRating) ? "text-yellow-500" : "text-gray-300"}>
                            ★
                        </span>
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">
                        ({product.ratings?.length || 0} reviews)
                    </span>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                    {product.description || "This is a high-quality product that meets all your needs. Built with premium materials and designed to last."}
                </p>

                <button
                    onClick={handleAddToCart}
                    className="bg-blue-900 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition-colors"
                >
                    🛒 Add to Cart
                </button>

                {/* ⭐ Give rating via clickable stars */}
                <div className="mt-6">
                    <p className="mb-2 font-medium">Rate this product:</p>
                    <div className="flex space-x-1">
                        {Array.from({ length: 5 }, (_, i) => {
                            const starValue = i + 1;
                            return (
                                <span
                                    key={i}
                                    onMouseEnter={() => setHoveredStar(starValue)}
                                    onMouseLeave={() => setHoveredStar(0)}
                                    onClick={() => handleRatingClick(starValue)}
                                    className={`cursor-pointer text-3xl transition-colors ${starValue <= (hoveredStar || Math.round(averageRating))
                                            ? "text-orange-500"
                                            : "text-gray-300"
                                        }`}
                                >
                                    ★
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;

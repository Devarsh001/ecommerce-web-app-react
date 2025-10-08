import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
    return (
        <div className="p-4 rounded-lg shadow hover:shadow-lg transform hover:scale-101 transition duration-300 hover:bg-white">
            <img
                src={product.image || "https://via.placeholder.com/300x200"} // fallback if empty
                alt={product.name}
                className="w-full h-50 md:h-60 object-cover object-bottom mb-2 rounded-md"
            />

            <h2 className="text-lg font-semibold">{product.name}</h2>

            {/* ✅ Price + Compared Price */}
            <div className="flex items-center gap-2 mb-2">
                <p className="text-lg font-semibold text-gray-800">
                    ₹{product.price}
                </p>
                <p className="text-sm text-gray-500 line-through">
                    ₹{parseInt(product.price * 1.2)} {/* Assuming compared price is 20% higher */}
                </p>
            </div>

            <Link
                to={`/products/${product.id}`}
                className="bg-blue-900 text-white px-4 py-2 rounded mt-2 inline-block hover:bg-blue-800"
            >
                View Details
            </Link>
        </div>
    );
};

export default ProductCard;

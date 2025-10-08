import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const ElectronicsCollection = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/products`)
            .then((response) => {
                setProducts(response.data);
            })
            .catch((error) => {
                console.error("Error Fetching products:", error);
            })
    }, []);

    const electronicsProducts = products.filter((product) => product.category === "electronics");

    return (
        <div className='p-4'>
            {electronicsProducts.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {
                            electronicsProducts.map((product) => (
                                <div key={product.id} className="rounded-lg shadow hover:shadow-lg transform hover:scale-101 transition duration-300 hover:bg-white">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-48 object-cover rounded"
                                    />
                                    <div className="p-4">
                                        <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
                                        <p className="text-gray-600 mb-2">{product.tagline}</p>
                                        <div className="flex items-center space-x-4">
                                            <p className="text-blue-600 font-bold">₹{product.price}</p>
                                            <p className="text-gray-400">
                                                <del>₹{product.price * 1.5}</del>
                                            </p>
                                        </div>
                                        <Link
                                            to={`/products/${product.id}`}
                                            className="bg-blue-700 text-white px-4 py-2 rounded mt-2 inline-block hover:bg-blue-800"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </>
            ) : (
                <p>No Matching Products Found !</p>
            )}
        </div>
    )
}

export default ElectronicsCollection
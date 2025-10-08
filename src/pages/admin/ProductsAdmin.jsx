// src/pages/admin/ProductsAdmin.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ProductsAdmin = () => {
    const [products, setProducts] = useState([]);
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        image: ""
    });
    const [editingProduct, setEditingProduct] = useState(null);

    // Fetch products
    const fetchProducts = () => {
        axios.get("http://localhost:5000/products")
            .then(res => setProducts(res.data))
            .catch(() => toast.error("Failed to fetch products"));
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Handle add new product
    const handleAdd = (e) => {
        e.preventDefault();
        axios.post("http://localhost:5000/products", newProduct)
            .then(() => {
                toast.success("Product added!");
                setNewProduct({ name: "", price: "", image: "" });
                fetchProducts();
            })
            .catch(() => toast.error("Failed to add product"));
    };

    // Handle delete
    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/products/${id}`)
            .then(() => {
                toast.success("Product deleted!");
                fetchProducts();
            })
            .catch(() => toast.error("Failed to delete product"));
    };

    // Handle update
    const handleUpdate = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:5000/products/${editingProduct.id}`, editingProduct)
            .then(() => {
                toast.success("Product updated!");
                setEditingProduct(null);
                fetchProducts();
            })
            .catch(() => toast.error("Failed to update product"));
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Manage Products</h1>

            {/* Add Product */}
            <form onSubmit={handleAdd} className="mb-6 flex gap-4 items-center">
                <input
                    type="text"
                    placeholder="Name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="text"
                    placeholder="Image URL"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    className="border p-2 rounded"
                    required
                />
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
                    Add
                </button>
            </form>

            {/* Edit Product Form */}
            {editingProduct && (
                <form onSubmit={handleUpdate} className="my-6 flex gap-4 items-center">
                    <input
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="border p-2 rounded"
                    />
                    <input
                        type="number"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                        className="border p-2 rounded"
                    />
                    <input
                        type="text"
                        value={editingProduct.image}
                        onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                        className="border p-2 rounded"
                    />
                    <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
                        Update
                    </button>
                    <button
                        type="button"
                        onClick={() => setEditingProduct(null)}
                        className="bg-gray-400 text-white px-4 py-2 rounded"
                    >
                        Cancel
                    </button>
                </form>
            )}

            {/* Product Table */}
            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Image</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Price</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id}>
                            <td className="border p-2">{p.id}</td>
                            <td className="border p-2">
                                <img src={p.image} alt={p.name} className="h-12 w-12 object-cover" />
                            </td>
                            <td className="border p-2">{p.name}</td>
                            <td className="border p-2">₹{p.price}</td>
                            <td className="border p-2">
                                <button
                                    onClick={() => setEditingProduct(p)}
                                    className="bg-blue-500 text-white px-2 py-1 mr-2 rounded"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(p.id)}
                                    className="bg-red-500 text-white px-2 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductsAdmin;

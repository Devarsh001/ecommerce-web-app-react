import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const OrdersAdmin = () => {
    const [orders, setOrders] = useState([]);

    const fetchOrders = () => {
        axios.get("http://localhost:5000/orders")
            .then(res => setOrders(res.data))
            .catch(() => toast.error("Failed to fetch orders"));
    };

    useEffect(() => { fetchOrders(); }, []);

    const handleUpdateStatus = (id, status) => {
        axios.patch(`http://localhost:5000/orders/${id}`, { status })
            .then(() => { toast.success("Order updated!"); fetchOrders(); })
            .catch(() => toast.error("Failed to update order"));
    };

    // ✅ Format date as "11 Aug 2025"
    const formatDate = (dateString) => {
        const options = { day: "2-digit", month: "short", year: "numeric" };
        return new Date(dateString).toLocaleDateString("en-GB", options);
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Manage Orders</h1>
            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">Order ID</th>
                        <th className="border p-2">Customer</th>
                        <th className="border p-2">Product</th>
                        <th className="border p-2">Total</th>
                        <th className="border p-2">Status</th>
                        <th className="border p-2">Date</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((o) => (
                        <tr key={o.id} className="text-center">
                            <td className="border p-2">{o.id}</td>
                            <td className="border p-2">{o.name}</td>
                            <td className="border p-2">
                                {o.items?.map(i => i.productName).join(", ")}
                            </td>
                            <td className="border p-2">₹{o.total}</td>
                            <td className="border p-2">{o.status || "Pending"}</td>
                            <td className="border p-2">{formatDate(o.date)}</td>
                            <td className="border p-2">
                                <button onClick={() => handleUpdateStatus(o.id, "Shipped")} className="bg-blue-500 text-white px-2 py-1 mr-2 rounded">Mark Shipped</button>
                                <button onClick={() => handleUpdateStatus(o.id, "Delivered")} className="bg-green-600 text-white px-2 py-1 rounded">Mark Delivered</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default OrdersAdmin;

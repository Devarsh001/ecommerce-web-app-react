// src/components/AdminLayout.jsx
import { Link, Outlet, useNavigate } from "react-router-dom";
import ProductsAdmin from "../pages/admin/ProductsAdmin";

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("isAdmin");
        localStorage.removeItem("adminUser");
        navigate("/admin/login");
    };

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-800 text-white flex flex-col justify-between fixed top-0 left-0 h-full">
                {/* Top Section */}
                <div className="p-4">
                    <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel</h2>
                    <nav className="flex flex-col gap-2">
                        {/* <Link to="/admin/products" className="p-3 rounded hover:bg-gray-700">Products</Link> */}
                        <Link to="/admin/orders" className="p-3 rounded hover:bg-gray-700">Orders</Link>
                        <Link to="/admin/blogs" className="p-3 rounded hover:bg-gray-700">Blogs</Link>
                        <Link to="/admin/users" className="p-3 rounded hover:bg-gray-700">Users</Link>
                        <Link to="/admin/contacts" className="p-3 rounded hover:bg-gray-700">Contacts</Link>
                    </nav>
                </div>

                {/* Bottom Section - Logout */}
                <div className="p-4 border-t border-gray-700">
                    <button
                        onClick={handleLogout}
                        className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded"
                    >
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-6 overflow-y-auto">
                <Outlet /> {/* Renders child routes */}
                <ProductsAdmin />
            </main>
        </div>
    );
};

export default AdminLayout;

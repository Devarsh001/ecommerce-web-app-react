// src/pages/admin/AdminLogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            // ✅ Fetch user from json-server (db.json)
            const response = await fetch(`http://localhost:5000/users?email=${email}&password=${password}`);
            const data = await response.json();

            if (data.length > 0 && data[0].role === "admin") {
                // ✅ Save admin login status
                localStorage.setItem("isAdmin", "true");
                localStorage.setItem("adminUser", JSON.stringify(data[0]));

                navigate("/admin/products"); // redirect to admin panel
            } else {
                alert("Invalid admin credentials or not authorized!");
            }
        } catch (error) {
            console.error("Error logging in:", error);
            alert("Something went wrong. Try again!");
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <form
                onSubmit={handleLogin}
                className="bg-white shadow-lg rounded-lg p-6 w-96"
            >
                <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>
                <input
                    type="email"
                    placeholder="Admin Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                />
                <button
                    type="submit"
                    className="w-full bg-blue-900 text-white py-2 rounded hover:bg-blue-700"
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default AdminLogin;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`http://localhost:5000/users?email=${email}`);
            const data = await res.json();

            if (data.length > 0 && data[0].password === password) {
                const loggedInUser = data[0];

                // ✅ Save user in localStorage
                localStorage.setItem("user", JSON.stringify(loggedInUser));
                alert("Login successful!");

                // ✅ Redirect based on role
                if (loggedInUser.role === "admin") {
                    navigate("/admin");
                } else {
                    navigate("/");
                }

                window.location.reload(); // refresh header state
            } else {
                alert("Invalid email or password!");
            }
        } catch (error) {
            console.error("Login Error:", error);
        }
    };

    return (
        <main className="container mx-auto px-4 py-10 max-w-md shadow rounded-lg absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
            <form onSubmit={handleLogin} className="space-y-4">
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 border rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 border rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" className="w-full bg-blue-900 text-white py-2 rounded">
                    Login
                </button>
            </form>
            <hr className="my-4" />
            <p className="text-center">New user ? <Link to='/signup' className="text-blue-600 hover:text-blue-400">Sign Up</Link> here</p>
        </main>
    );
};

export default Login;

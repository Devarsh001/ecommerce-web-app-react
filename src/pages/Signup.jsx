import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            // 🔹 First check if email already exists
            const checkRes = await fetch(`http://localhost:5000/users?email=${email}`);
            const existingUsers = await checkRes.json();

            if (existingUsers.length > 0) {
                alert("Email already in use! Please use another email.");
                return; // stop signup
            }

            // 🔹 If not exist, create new user
            const newUser = { name, email, password };

            const res = await fetch("http://localhost:5000/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newUser),
            });

            if (res.ok) {
                alert("Signup successful! Please login.");
                navigate("/login");
            } else {
                alert("Error during signup.");
            }
        } catch (error) {
            console.error("Signup Error:", error);
            alert("Something went wrong!");
        }
    };

    return (
        <main className="container mx-auto px-4 py-10 max-w-md shadow rounded-lg absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <h1 className="text-2xl font-bold mb-6 text-center">Signup</h1>
            <form onSubmit={handleSignup} className="space-y-4">
                <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-2 border rounded"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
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
                    Signup
                </button>
            </form>
            <hr className="my-4" />
            <p className="text-center">
                Already have account?{" "}
                <Link to="/login" className="text-blue-600 hover:text-blue-400">
                    Login
                </Link>{" "}
                here
            </p>
        </main>
    );
};

export default Signup;

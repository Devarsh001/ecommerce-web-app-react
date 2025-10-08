import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const UsersAdmin = () => {
    const [users, setUsers] = useState([]);

    const fetchUsers = () => {
        axios.get("http://localhost:5000/users")
            .then(res => setUsers(res.data))
            .catch(() => toast.error("Failed to fetch users"));
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/users/${id}`)
            .then(() => { toast.success("User deleted!"); fetchUsers(); })
            .catch(() => toast.error("Failed to delete user"));
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Manage Users</h1>
            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Role</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id}>
                            <td className="border p-2">{u.id}</td>
                            <td className="border p-2">{u.name}</td>
                            <td className="border p-2">{u.email}</td>
                            <td className="border p-2">{u.role}</td>
                            <td className="border p-2">
                                <button onClick={() => handleDelete(u.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UsersAdmin;

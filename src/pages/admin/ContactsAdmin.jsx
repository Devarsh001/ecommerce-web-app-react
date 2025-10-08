import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ContactsAdmin = () => {
    const [contacts, setContacts] = useState([]);

    const fetchContacts = () => {
        axios.get("http://localhost:5000/contacts")
            .then(res => setContacts(res.data))
            .catch(() => toast.error("Failed to fetch contacts"));
    };

    useEffect(() => { fetchContacts(); }, []);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/contacts/${id}`)
            .then(() => { toast.success("Message deleted!"); fetchContacts(); })
            .catch(() => toast.error("Failed to delete contact"));
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Manage Contact Inquiries</h1>
            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Message</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((c) => (
                        <tr key={c.id}>
                            <td className="border p-2">{c.id}</td>
                            <td className="border p-2">{c.name}</td>
                            <td className="border p-2">{c.email}</td>
                            <td className="border p-2">{c.message}</td>
                            <td className="border p-2">
                                <button onClick={() => handleDelete(c.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ContactsAdmin;

// src/pages/admin/BlogsAdmin.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const BlogsAdmin = () => {
    const [blogs, setBlogs] = useState([]);
    const [newBlog, setNewBlog] = useState({ title: "", description: "", image: "" });
    const [editingBlog, setEditingBlog] = useState(null);

    // ✅ Fetch blogs from JSON-server
    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const res = await axios.get("http://localhost:5000/blogs");
            setBlogs(res.data);
        } catch (error) {
            console.error("Error fetching blogs:", error);
        }
    };

    // ✅ Add new blog
    const handleAddBlog = async () => {
        try {
            await axios.post("http://localhost:5000/blogs", newBlog);
            setNewBlog({ title: "", description: "", image: "" });
            fetchBlogs();
        } catch (error) {
            console.error("Error adding blog:", error);
        }
    };

    // ✅ Delete blog
    const handleDeleteBlog = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/blogs/${id}`);
            fetchBlogs();
        } catch (error) {
            console.error("Error deleting blog:", error);
        }
    };

    // ✅ Update blog
    const handleUpdateBlog = async () => {
        try {
            await axios.put(`http://localhost:5000/blogs/${editingBlog.id}`, editingBlog);
            setEditingBlog(null);
            fetchBlogs();
        } catch (error) {
            console.error("Error updating blog:", error);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">Manage Blogs</h2>

            {/* Add Blog */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Add Blog</h3>
                <input
                    type="text"
                    placeholder="Blog Title"
                    value={newBlog.title}
                    onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    className="border p-2 mr-2"
                />
                <input
                    type="text"
                    placeholder="Blog Description"
                    value={newBlog.description}
                    onChange={(e) => setNewBlog({ ...newBlog, description: e.target.value })}
                    className="border p-2 mr-2"
                />
                <input
                    type="text"
                    placeholder="Image URL"
                    value={newBlog.image}
                    onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                    className="border p-2 mr-2"
                />
                <button
                    onClick={handleAddBlog}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Add Blog
                </button>
            </div>

            {/* Blog List */}
            <h3 className="text-lg font-semibold mb-2">Blogs</h3>
            <ul>
                {blogs.map((blog) => (
                    <li key={blog.id} className="mb-4 border p-4">
                        {editingBlog && editingBlog.id === blog.id ? (
                            <div>
                                <input
                                    type="text"
                                    value={editingBlog.title}
                                    onChange={(e) =>
                                        setEditingBlog({ ...editingBlog, title: e.target.value })
                                    }
                                    className="border p-2 mr-2"
                                />
                                <input
                                    type="text"
                                    value={editingBlog.description}
                                    onChange={(e) =>
                                        setEditingBlog({ ...editingBlog, description: e.target.value })
                                    }
                                    className="border p-2 mr-2"
                                />
                                <input
                                    type="text"
                                    value={editingBlog.image}
                                    onChange={(e) =>
                                        setEditingBlog({ ...editingBlog, image: e.target.value })
                                    }
                                    className="border p-2 mr-2"
                                />
                                <button
                                    onClick={handleUpdateBlog}
                                    className="bg-green-500 text-white px-4 py-2 mr-2 rounded"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={() => setEditingBlog(null)}
                                    className="bg-gray-500 text-white px-4 py-2 rounded"
                                >
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <div>
                                <h4 className="font-semibold">{blog.title}</h4>
                                <p>{blog.description}</p>
                                {blog.image && (
                                    <img src={blog.image} alt={blog.title} className="w-40 my-2" />
                                )}
                                <button
                                    onClick={() => setEditingBlog(blog)}
                                    className="bg-yellow-500 text-white px-3 py-1 mr-2 rounded"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDeleteBlog(blog.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BlogsAdmin;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    // const [newBlog, setNewBlog] = useState({ title: "", excerpt: "", image: "" });

    // Fetch blogs
    useEffect(() => {
        axios
            .get("http://localhost:5000/blogs")
            .then((res) => setBlogs(res.data))
            .catch((err) => console.error(err));
    }, []);

    // Add blog
    // const handleAddBlog = (e) => {
    //     e.preventDefault();
    //     const blogData = {
    //         ...newBlog,
    //         date: new Date().toLocaleDateString("en-US", {
    //             month: "short",
    //             day: "numeric",
    //             year: "numeric",
    //         }),
    //     };

    //     axios.post("http://localhost:5000/blogs", blogData).then((res) => {
    //         setBlogs([res.data, ...blogs]); // latest on top
    //         setNewBlog({ title: "", excerpt: "", image: "" }); // reset form
    //     });
    // };

    return (
        <div className="container mx-auto py-12 px-6">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800">Latest from Our Blog</h1>
                <p className="text-gray-500 mt-3">
                    Insights, guides, and updates from the E-Shop team.
                </p>
            </div>

            {/* Add Blog Form */}
            {/* <form
                onSubmit={handleAddBlog}
                className="mb-12 max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-white border border-blue-100 p-8 shadow-md rounded-xl"
            >
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                    Add a New Blog Post
                </h2>
                <input
                    type="text"
                    placeholder="Blog Title"
                    value={newBlog.title}
                    onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    className="w-full border border-gray-300 p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                />
                <textarea
                    placeholder="Short Description"
                    value={newBlog.excerpt}
                    onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                    className="w-full border border-gray-300 p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    rows="3"
                    required
                />
                <input
                    type="text"
                    placeholder="Image URL (optional)"
                    value={newBlog.image}
                    onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                    className="w-full border border-gray-300 p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                    type="submit"
                    className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200"
                >
                    Publish Blog
                </button>
            </form> */}

            {/* Blog Cards */}
            <div className="grid md:grid-cols-3 gap-8">
                {blogs.map((post) => (
                    <div
                        key={post.id}
                        className="bg-white border border-gray-100 shadow-sm rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
                    >
                        {/* Thumbnail */}
                        {post.image ? (
                            <img
                                src={post.image}
                                alt={post.title}
                                className="h-48 w-full object-cover"
                            />
                        ) : (
                            <div className="h-48 bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center">
                                <span className="text-gray-400 text-sm">No Image</span>
                            </div>
                        )}

                        {/* Content */}
                        <div className="p-6">
                            <p className="text-xs text-gray-400 mb-2">{post.date}</p>
                            <h2 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">
                                {post.title}
                            </h2>
                            <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                            <Link to={`/blogs/${post.id}`} className="text-blue-600 font-medium hover:underline">
                                Read More →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blogs;

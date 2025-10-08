import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const BlogDetails = () => {
    const { id } = useParams(); // get blog id from URL
    const [blog, setBlog] = useState(null);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/blogs/${id}`)
            .then((res) => setBlog(res.data))
            .catch((err) => console.error(err));
    }, [id]);

    if (!blog) {
        return <p className="text-center text-gray-500">Loading blog...</p>;
    }

    return (
        <div className="container mx-auto py-12 px-6 max-w-3xl">
            <Link to="/blogs" className="text-blue-600 hover:underline">
                ← Back to Blogs
            </Link>
            <div className="mt-6 bg-white border shadow-sm rounded-xl overflow-hidden">
                {/* Blog Image */}
                {blog.image ? (
                    <img src={blog.image} alt={blog.title} className="w-full h-64 object-cover" />
                ) : (
                    <div className="h-64 bg-gray-200 flex items-center justify-center text-gray-400">
                        No Image
                    </div>
                )}

                {/* Blog Content */}
                <div className="p-6">
                    <p className="text-xs text-gray-400 mb-2">{blog.date}</p>
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">{blog.title}</h1>
                    <p className="text-gray-700 leading-relaxed">{blog.excerpt}</p>
                </div>
            </div>
        </div>
    );
};

export default BlogDetails;

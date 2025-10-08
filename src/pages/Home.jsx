import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { Link, useNavigate } from "react-router-dom";

// Our Services
import { FaTruck, FaHeadset, FaLock, FaUndoAlt } from "react-icons/fa";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [sortOption, setSortOption] = useState("relevance");
    const [currentPage, setCurrentPage] = useState(1);

    const navigate = useNavigate();

    // ✅ Number of products per device
    const getPageSize = () => {
        if (window.innerWidth >= 1024) return 8; // Desktop
        if (window.innerWidth >= 768) return 9; // Tablet
        return 6; // Mobile
    };

    const [pageSize, setPageSize] = useState(getPageSize());

    // ✅ Update page size on window resize
    useEffect(() => {
        const handleResize = () => setPageSize(getPageSize());
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // ✅ Fetch products
    useEffect(() => {
        axios
            .get("http://localhost:5000/products")
            .then((res) => {
                setProducts(res.data);

                // Extract unique categories
                const uniqueCategories = [
                    "all",
                    ...new Set(res.data.map((p) => p.category)),
                ];
                setCategories(uniqueCategories);
            })
            .catch((err) => console.error(err));
    }, []);

    // ✅ Filter products by category
    const filteredProducts =
        selectedCategory === "all"
            ? products
            : products.filter((p) => p.category === selectedCategory);

    // ✅ Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortOption === "low-to-high") return a.price - b.price;
        if (sortOption === "high-to-low") return b.price - a.price;
        if (sortOption === "a-z") return a.name.localeCompare(b.name);
        if (sortOption === "z-a") return b.name.localeCompare(a.name);
        return 0; // relevance (default order)
    });

    // ✅ Pagination logic
    const indexOfLastProduct = currentPage * pageSize;
    const indexOfFirstProduct = indexOfLastProduct - pageSize;
    const currentProducts = sortedProducts.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );
    const bestSellers = products.filter((product) => product.tags === "our-choice")
    const totalPages = Math.ceil(sortedProducts.length / pageSize);

    return (
        <div>
            {/* 🔹 Banner Section */}
            <div className="relative w-full h-[400px] md:h-[500px] bg-gray-200">
                <img
                    src="https://source.unsplash.com/1600x600/?shopping,ecommerce"
                    alt="Banner"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-center items-center bg-gray-900 bg-opacity-40 text-white text-center px-4">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                        Discover Amazing Deals
                    </h1>
                    <p className="text-lg md:text-xl mb-6">
                        Shop the latest trends at unbeatable prices
                    </p>
                    <a href="#products" className="px-6 py-3 bg-blue-500 hover:bg-blue-900 rounded-md text-white font-semibold shadow-lg transition">
                        Shop Now
                    </a>
                </div>
            </div>

            {/* 🔹 Editor's Pick */}
            <div className="bg-white px-6 py-12 mb-12">
                <h2 className="text-2xl font-bold text-center mb-6 uppercase">Editor's Pick</h2>
                <p className="text-center text-gray-500 mb-8">Discover handpicked selections just for you</p>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mx-auto">
                    <div className="relative" onClick={() => navigate('/electronicscol')}>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsip-np_krtSTOmX-ATG7p2i5_zk3e_pfH2Q&s" alt="Women" className="w-full h-full object-cover rounded-xl shadow-md" />
                        <button className="absolute bottom-4 left-4 px-4 py-2 bg-white text-black font-semibold rounded-md shadow"
                        >Electronics</button>
                    </div>
                    <div className="relative" onClick={() => navigate('/homecol')}>
                        <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTqLHS6BEaQd3x6-SPBnVy8bylr6ZCLzw1yvbGDguVUY3AAMVWoXjQOVY6YUBmBj7Xcdd8GNkjSMaX9mdps_dNHWwEd7TKZoGkzZH-pRE0FLizYHmmT6OfrEw" alt="Accessories" className="w-full h-full object-cover rounded-xl shadow-md" />
                        <button className="absolute bottom-4 left-4 px-4 py-2 bg-white text-black font-semibold rounded-md shadow">Home</button>
                    </div>
                    <div className="relative" onClick={() => navigate('/mencol')}>
                        <img src="data:image/jpeg;base64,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" alt="Men" className="w-full h-full object-cover rounded-xl shadow-md" />
                        <button className="absolute bottom-4 left-4 px-4 py-2 bg-white text-black font-semibold rounded-md shadow">Men</button>
                    </div>
                    <div className="relative" onClick={() => navigate('/womencol')}>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsip-np_krtSTOmX-ATG7p2i5_zk3e_pfH2Q&s" alt="Women" className="w-full h-full object-cover rounded-xl shadow-md" />
                        <button className="absolute bottom-4 left-4 px-4 py-2 bg-white text-black font-semibold rounded-md shadow"
                        >Women</button>
                    </div>
                    <div className="relative" onClick={() => navigate('/accessoriescol')}>
                        <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTqLHS6BEaQd3x6-SPBnVy8bylr6ZCLzw1yvbGDguVUY3AAMVWoXjQOVY6YUBmBj7Xcdd8GNkjSMaX9mdps_dNHWwEd7TKZoGkzZH-pRE0FLizYHmmT6OfrEw" alt="Accessories" className="w-full h-full object-cover rounded-xl shadow-md" />
                        <button className="absolute bottom-4 left-4 px-4 py-2 bg-white text-black font-semibold rounded-md shadow">Accessories</button>
                    </div>
                </div>
            </div>

            {/* 🔹 Feature Cards */}
            <div>
                <h2 className="text-2xl font-bold text-center mb-6 uppercase">
                    Why E-Shop
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 mb-16">
                    {[
                        {
                            title: "Free Shipping",
                            desc: "On orders above ₹2500",
                            icon: <FaTruck className="text-4xl text-blue-600" />,
                        },
                        {
                            title: "24/7 Support",
                            desc: "We are here to help you anytime",
                            icon: <FaHeadset className="text-4xl text-green-600" />,
                        },
                        {
                            title: "Secure Payment",
                            desc: "100% protected transactions",
                            icon: <FaLock className="text-4xl text-purple-600" />,
                        },
                        {
                            title: "Easy Returns",
                            desc: "Hassle-free returns within 7 days",
                            icon: <FaUndoAlt className="text-4xl text-red-600" />,
                        },
                    ].map((feature, idx) => (
                        <div
                            key={idx}
                            className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
                        >
                            <div className="mb-4">{feature.icon}</div>
                            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                            <p className="text-gray-600 text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>


            {/* 🔹 Bestseller Products */}
            <div className="px-6 py-10 bg-gray-50">
                <h2 className="text-2xl font-bold text-center mb-6 uppercase">
                    Bestseller Products
                </h2>

                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={1} // mobile
                    breakpoints={{
                        640: { slidesPerView: 2 }, // sm
                        768: { slidesPerView: 3 }, // md
                        1024: { slidesPerView: 5 }, // lg
                    }}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000 }}
                >
                    {bestSellers.map((product) => (
                        <SwiperSlide key={product.id} className="mb-13">
                            <Link
                                to={`/products/${product.id}`}
                                className="bg-white rounded-lg shadow hover:shadow-lg transition p-3 text-center"
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-64 object-cover rounded-lg mb-3"
                                />
                                <h3 className="text-sm font-medium mb-1">{product.name}</h3>
                                <p className="text-lg font-semibold text-gray-800">
                                    ₹{product.price}
                                </p>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>


            {/* 🔹 Product Section */}
            <div className="px-6 py-10" id="products">
                <h2 className="text-2xl font-bold text-center mb-6 uppercase">
                    Discounted Products - 20% Off
                </h2>

                <div className="flex md:justify-between justify-center md:flex-row flex-col">
                    {/* 🔹 Category Filter */}
                    <div className="flex flex-wrap md:justify-start justify-center gap-3 mb-6">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => {
                                    setSelectedCategory(cat);
                                    setCurrentPage(1); // reset to page 1
                                }}
                                className={`px-4 py-2 rounded-md shadow-sm text-sm font-medium transition ${selectedCategory === cat
                                    ? "bg-blue-500 text-white"
                                    : "bg-white hover:bg-gray-100"
                                    }`}
                            >
                                {cat === "all"
                                    ? "All"
                                    : cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* 🔹 Sorting Dropdown */}
                    <div className="flex md:justify-end justify-center mb-6">
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                            className="border p-2 rounded-md"
                        >
                            <option value="relevance">Relevance</option>
                            <option value="low-to-high">Price: Low to High</option>
                            <option value="high-to-low">Price: High to Low</option>
                            <option value="a-z">A - Z</option>
                            <option value="z-a">Z - A</option>
                        </select>
                    </div>
                </div>

                {/* 🔹 Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {currentProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* 🔹 Pagination */}
                <div className="flex justify-center mt-8 space-x-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-3 py-1 shadow-sm rounded ${currentPage === i + 1
                                ? "bg-blue-500 text-white"
                                : "bg-white hover:bg-gray-100"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;


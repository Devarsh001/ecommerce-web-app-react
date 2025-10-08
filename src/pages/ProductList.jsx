import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import FilterSortBar from "../components/FilterSortBar";
import Pagination from "../components/Pagination";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [sortOption, setSortOption] = useState("relevance");
    const [currentPage, setCurrentPage] = useState(1);

    // ✅ Dynamic page size
    const getPageSize = () => {
        if (window.innerWidth >= 1024) return 8;
        if (window.innerWidth >= 768) return 9;
        return 6;
    };
    const [pageSize, setPageSize] = useState(getPageSize());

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

                const uniqueCategories = ["all", ...new Set(res.data.map((p) => p.category))];
                setCategories(uniqueCategories);
            })
            .catch((err) => console.error(err));
    }, []);

    // ✅ Filter + Sort
    const filteredProducts =
        selectedCategory === "all"
            ? products
            : products.filter((p) => p.category === selectedCategory);

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortOption === "low-to-high") return a.price - b.price;
        if (sortOption === "high-to-low") return b.price - a.price;
        if (sortOption === "a-z") return a.name.localeCompare(b.name);
        if (sortOption === "z-a") return b.name.localeCompare(a.name);
        return 0;
    });

    // ✅ Pagination Logic
    const indexOfLastProduct = currentPage * pageSize;
    const indexOfFirstProduct = indexOfLastProduct - pageSize;
    const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(sortedProducts.length / pageSize);

    return (
        <div className="px-6 py-10" id="products">
            {/* 🔹 Reusable Filter & Sort Bar */}
            <FilterSortBar
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={(cat) => {
                    setSelectedCategory(cat);
                    setCurrentPage(1); // reset page when category changes
                }}
                sortOption={sortOption}
                setSortOption={setSortOption}
            />

            {/* 🔹 Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {currentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* 🔹 Reusable Pagination */}
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    );
};

export default ProductList;

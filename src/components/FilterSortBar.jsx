// components/FilterSortBar.jsx
import React from "react";

const FilterSortBar = ({
    categories,
    selectedCategory,
    setSelectedCategory,
    sortOption,
    setSortOption,
}) => {
    return (
        <div className="flex justify-between flex-wrap gap-4 mb-6">
            {/* 🔹 Category Filter */}
            <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 border rounded-md text-sm font-medium transition ${selectedCategory === cat
                                ? "bg-blue-500 text-white border-blue-500"
                                : "bg-white hover:bg-gray-100"
                            }`}
                    >
                        {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                ))}
            </div>

            {/* 🔹 Sorting Dropdown */}
            <div>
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
    );
};

export default FilterSortBar;

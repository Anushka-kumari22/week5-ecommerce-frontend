import { useSelector } from "react-redux";
import { useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";

const ProductList = () => {
  const products = useSelector((state) => state.products.products);

  const [category, setCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  let filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  if (sortOption === "priceLowHigh") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOption === "priceHighLow") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-6 rounded-lg">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Explore Products
      </h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 justify-center">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded-lg"
        >
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border p-2 rounded-lg"
        >
          <option value="">Sort By</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductList from "../components/product/ProductList";
import SearchBar from "../components/common/SearchBar";
import { fetchProducts } from "../services/api";
import { categories, subCategories } from "../data/products";
import "./Products.css";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
];

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get("category") || "all";
  const subCategory = searchParams.get("subCategory") || "all";
  const sort = searchParams.get("sort") || "newest";
  const search = searchParams.get("search") || "";
  const maxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : 250;

  const setParam = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val === "all" || val === "" || val === "newest" || val === "250") {
      p.delete(key);
    } else {
      p.set(key, val);
    }
    setSearchParams(p);
  };

  useEffect(() => {
    setLoading(true);
    fetchProducts({ category, subCategory, sort, search, maxPrice }).then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, [category, subCategory, sort, search, maxPrice]);

  return (
    <div className="page container">
      <h1 className="section-title">Shop All Products</h1>
      <p className="section-subtitle">{products.length} products found</p>

      <div className="products-layout">
        {/* Sidebar filters */}
        <aside className="filters-sidebar">
          <h3 className="filter-heading">Filters</h3>

          <div className="filter-group">
            <p className="filter-label">Category</p>
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-btn${category === c ? " active" : ""}`}
                onClick={() => setParam("category", c)}
              >
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <p className="filter-label">Type</p>
            {subCategories.map((s) => (
              <button
                key={s}
                className={`filter-btn${subCategory === s ? " active" : ""}`}
                onClick={() => setParam("subCategory", s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <p className="filter-label">Max Price: <strong>${maxPrice}</strong></p>
            <input
              type="range"
              min={10}
              max={250}
              step={5}
              value={maxPrice}
              onChange={(e) => setParam("maxPrice", e.target.value)}
              className="price-slider"
            />
            <div className="price-range-labels"><span>$10</span><span>$250</span></div>
          </div>

          <button
            className="filter-clear"
            onClick={() => setSearchParams({})}
          >
            Clear All Filters
          </button>
        </aside>

        {/* Main content */}
        <div className="products-main">
          <div className="products-toolbar">
            <SearchBar onSearch={(v) => setParam("search", v)} placeholder="Search products..." />
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setParam("sort", e.target.value)}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <ProductList products={products} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default Products;

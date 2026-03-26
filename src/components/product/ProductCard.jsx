import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Rating from "../common/Rating";
import "./ProductCard.css";

const badgeClass = {
  "Best Seller": "badge-bestseller",
  Sale: "badge-sale",
  New: "badge-new",
  Popular: "badge-popular",
  Premium: "badge-premium",
  Trending: "badge-trending",
};

function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card-img-wrap">
        <img src={product.image} alt={product.name} className="product-card-img" loading="lazy" />
        {product.badge && (
          <span className={`badge ${badgeClass[product.badge] || "badge-new"}`}>{product.badge}</span>
        )}
        {!product.inStock && <div className="out-of-stock-overlay">Out of Stock</div>}
        <button
          className={`quick-add${added ? " quick-add-done" : ""}`}
          onClick={handleAdd}
          disabled={!product.inStock}
        >
          {added ? "✓ Added" : "+ Add to Cart"}
        </button>
      </div>
      <div className="product-card-info">
        <p className="product-card-category">{product.category} · {product.subCategory}</p>
        <h3 className="product-card-name">{product.name}</h3>
        <Rating value={product.rating} reviews={product.reviews} />
        <div className="product-card-price">
          <span className="price-current">${product.price}</span>
          {product.originalPrice > product.price && (
            <>
              <span className="price-original">${product.originalPrice}</span>
              <span className="price-discount">-{discount}%</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;

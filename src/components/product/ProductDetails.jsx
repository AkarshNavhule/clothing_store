import { useState } from "react";
import { useCart } from "../../context/CartContext";
import Rating from "../common/Rating";
import Button from "../common/Button";
import "./ProductDetails.css";

const badgeClass = {
  "Best Seller": "badge-bestseller",
  Sale: "badge-sale",
  New: "badge-new",
  Popular: "badge-popular",
  Premium: "badge-premium",
  Trending: "badge-trending",
};

function ProductDetails({ product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAdd = () => {
    addItem({ ...product, color: selectedColor }, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pd-layout">
      {/* Image gallery */}
      <div className="pd-gallery">
        <div className="pd-main-img-wrap">
          <img src={product.images[activeImg]} alt={product.name} className="pd-main-img" />
          {product.badge && (
            <span className={`badge ${badgeClass[product.badge] || "badge-new"}`}>{product.badge}</span>
          )}
        </div>
        {product.images.length > 1 && (
          <div className="pd-thumbs">
            {product.images.map((img, i) => (
              <button
                key={i}
                className={`pd-thumb${i === activeImg ? " active" : ""}`}
                onClick={() => setActiveImg(i)}
              >
                <img src={img} alt={`View ${i + 1}`} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info panel */}
      <div className="pd-info">
        <p className="pd-category">{product.category} · {product.subCategory}</p>
        <h1 className="pd-name">{product.name}</h1>
        <Rating value={product.rating} reviews={product.reviews} size="md" />

        <div className="pd-price">
          <span className="pd-price-current">${product.price}</span>
          {product.originalPrice > product.price && (
            <>
              <span className="pd-price-original">${product.originalPrice}</span>
              <span className="price-discount">-{discount}%</span>
            </>
          )}
        </div>

        <p className="pd-desc">{product.description}</p>

        {/* Color */}
        <div className="pd-option">
          <p className="pd-option-label">Color: <strong>{selectedColor}</strong></p>
          <div className="pd-colors">
            {product.colors.map((c) => (
              <button
                key={c}
                className={`pd-color-btn${c === selectedColor ? " active" : ""}`}
                onClick={() => setSelectedColor(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="pd-option">
          <p className="pd-option-label">Size: <strong>{selectedSize}</strong></p>
          <div className="pd-sizes">
            {product.sizes.map((s) => (
              <button
                key={s}
                className={`pd-size-btn${s === selectedSize ? " active" : ""}`}
                onClick={() => setSelectedSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="pd-actions">
          <Button
            variant={added ? "dark" : "primary"}
            size="lg"
            fullWidth
            onClick={handleAdd}
            disabled={!product.inStock}
          >
            {!product.inStock ? "Out of Stock" : added ? "✓ Added to Cart!" : "Add to Cart"}
          </Button>
        </div>

        <div className="pd-meta">
          <span>✔ Free shipping on orders over $80</span>
          <span>✔ Easy 30-day returns</span>
          <span>✔ Secure checkout</span>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductList from "../components/product/ProductList";
import { fetchFeaturedProducts } from "../services/api";
import Button from "../components/common/Button";
import "./Home.css";

function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts().then((data) => {
      setFeatured(data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-tag">New Collection 2026</p>
            <h1 className="hero-title">Style That<br /><span>Speaks for You</span></h1>
            <p className="hero-sub">Discover our latest arrivals — premium quality clothing for every occasion and every style.</p>
            <div className="hero-actions">
              <Link to="/products"><Button variant="primary" size="lg">Shop Now</Button></Link>
              <Link to="/products?category=women"><Button variant="outline" size="lg">Women's Collection</Button></Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card-stack">
              <div className="hero-card hc-1">
                <img src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=300&q=80" alt="Fashion" />
              </div>
              <div className="hero-card hc-2">
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80" alt="Style" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container stats-inner">
          {[["500+", "Products"], ["10K+", "Happy Customers"], ["Free", "Shipping $80+"], ["30 Day", "Easy Returns"]].map(([val, label]) => (
            <div key={label} className="stat-item">
              <strong>{val}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">Find exactly what you're looking for</p>
        <div className="categories-grid">
          {[
            { label: "Men", img: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400&q=80", cat: "men" },
            { label: "Women", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80", cat: "women" },
            { label: "Unisex", img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80", cat: "unisex" },
          ].map(({ label, img, cat }) => (
            <Link key={cat} to={`/products?category=${cat}`} className="category-card">
              <img src={img} alt={label} />
              <div className="category-overlay">
                <h3>{label}</h3>
                <span>Shop Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container featured-section">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">Handpicked just for you</p>
        <ProductList products={featured} loading={loading} />
        <div className="view-all">
          <Link to="/products"><Button variant="outline" size="lg">View All Products</Button></Link>
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="container promo-inner">
          <div>
            <h2>Summer Sale — Up to 30% Off</h2>
            <p>Limited time offer. Use code <strong>SUMMER30</strong> at checkout.</p>
          </div>
          <Link to="/products"><Button variant="primary" size="lg">Grab the Deal</Button></Link>
        </div>
      </section>
    </div>
  );
}

export default Home;

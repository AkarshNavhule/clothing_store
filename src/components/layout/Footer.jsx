import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">👗 FashionStore</span>
          <p>Your one-stop shop for modern fashion. Quality clothing for every occasion.</p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Shop</h4>
            <Link to="/products">All Products</Link>
            <Link to="/products?category=men">Men</Link>
            <Link to="/products?category=women">Women</Link>
            <Link to="/products?category=unisex">Unisex</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Size Guide</a>
            <a href="#">Returns</a>
            <a href="#">Shipping</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 FashionStore. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

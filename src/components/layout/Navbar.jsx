import { Link, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { totalItems } = useCart();
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
  ];

  return (
    <nav className="navbar-nav">
      <div className="nav-links">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className={`nav-link${pathname === l.to ? " active" : ""}`}>
            {l.label}
          </Link>
        ))}
      </div>
      <Link to="/cart" className={`nav-cart${pathname === "/cart" ? " active" : ""}`}>
        <span className="cart-icon">🛒</span>
        <span className="cart-label">Cart</span>
        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
      </Link>
    </nav>
  );
}

export default Navbar;

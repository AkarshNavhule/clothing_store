import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="header-logo">
          <span className="logo-icon">👗</span>
          <span className="logo-text">FashionStore</span>
        </Link>
        <Navbar />
      </div>
    </header>
  );
}

export default Header;

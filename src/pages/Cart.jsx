import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import Button from "../components/common/Button";
import "./Cart.css";

function Cart() {
  const { items, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="page container">
        <div className="empty-state">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products"><Button variant="primary" size="lg">Start Shopping</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="cart-header">
        <h1 className="section-title">Shopping Cart</h1>
        <button className="clear-cart-btn" onClick={clearCart}>Clear All</button>
      </div>
      <div className="cart-layout">
        <div className="cart-items-list">
          {items.map((item) => (
            <CartItem key={`${item.id}-${item.size}`} item={item} />
          ))}
        </div>
        <CartSummary />
      </div>
    </div>
  );
}

export default Cart;

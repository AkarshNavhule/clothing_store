import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Button from "../common/Button";
import "./CartSummary.css";

function CartSummary() {
  const { totalPrice } = useCart();
  const navigate = useNavigate();
  const shipping = totalPrice >= 80 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  return (
    <div className="cart-summary">
      <h3 className="summary-title">Order Summary</h3>
      <div className="summary-row">
        <span>Subtotal</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
      <div className="summary-row">
        <span>Shipping</span>
        <span>{shipping === 0 ? <span className="free-shipping">FREE</span> : `$${shipping.toFixed(2)}`}</span>
      </div>
      <div className="summary-row">
        <span>Tax (8%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      {shipping > 0 && (
        <p className="shipping-notice">Add ${(80 - totalPrice).toFixed(2)} more for free shipping!</p>
      )}
      <hr className="divider" />
      <div className="summary-row summary-total">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <Button variant="primary" size="lg" fullWidth onClick={() => navigate("/checkout")}>
        Proceed to Checkout
      </Button>
      <Button variant="ghost" size="md" fullWidth onClick={() => navigate("/products")}>
        Continue Shopping
      </Button>
    </div>
  );
}

export default CartSummary;

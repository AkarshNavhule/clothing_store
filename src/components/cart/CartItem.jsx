import { useCart } from "../../context/CartContext";
import "./CartItem.css";

function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-img" />
      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-meta">Size: {item.size}</p>
        <p className="cart-item-price">${item.price}</p>
      </div>
      <div className="cart-item-controls">
        <div className="qty-controls">
          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>−</button>
          <span className="qty-val">{item.quantity}</span>
          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button>
        </div>
        <p className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>
        <button className="cart-item-remove" onClick={() => removeItem(item.id, item.size)}>🗑</button>
      </div>
    </div>
  );
}

export default CartItem;

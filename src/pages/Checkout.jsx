import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Button from "../components/common/Button";
import "./Checkout.css";

const STEPS = ["Shipping", "Payment", "Confirmation"];

function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "US",
    cardName: "", cardNumber: "", expiry: "", cvv: "",
  });
  const [errors, setErrors] = useState({});

  const shipping = totalPrice >= 80 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const total = (totalPrice + shipping + tax).toFixed(2);

  if (items.length === 0 && step < 2) {
    navigate("/cart");
    return null;
  }

  const update = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: "" }));
  };

  const validateShipping = () => {
    const req = ["firstName", "lastName", "email", "address", "city", "state", "zip"];
    const errs = {};
    req.forEach((f) => { if (!form[f].trim()) errs[f] = "Required"; });
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs = {};
    if (!form.cardName.trim()) errs.cardName = "Required";
    if (form.cardNumber.replace(/\s/g, "").length < 16) errs.cardNumber = "Invalid card number";
    if (!form.expiry.match(/^\d{2}\/\d{2}$/)) errs.expiry = "Use MM/YY";
    if (form.cvv.length < 3) errs.cvv = "Invalid CVV";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const formatCard = (val) => val.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim().slice(0, 19);
  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "");
    return digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2, 4)}` : digits;
  };

  const nextStep = () => {
    if (step === 0 && !validateShipping()) return;
    if (step === 1 && !validatePayment()) return;
    if (step === 1) { clearCart(); }
    setStep((s) => s + 1);
  };

  return (
    <div className="page container">
      {/* Step indicator */}
      <div className="checkout-steps">
        {STEPS.map((s, i) => (
          <div key={s} className={`checkout-step${i <= step ? " active" : ""}${i < step ? " done" : ""}`}>
            <div className="step-circle">{i < step ? "✓" : i + 1}</div>
            <span>{s}</span>
          </div>
        ))}
      </div>

      {step < 2 ? (
        <div className="checkout-layout">
          <div className="checkout-form-panel">
            {step === 0 && (
              <div>
                <h2 className="form-section-title">Shipping Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input name="firstName" value={form.firstName} onChange={update} placeholder="John" />
                    {errors.firstName && <span className="field-error">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input name="lastName" value={form.lastName} onChange={update} placeholder="Doe" />
                    {errors.lastName && <span className="field-error">{errors.lastName}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input name="email" type="email" value={form.email} onChange={update} placeholder="john@example.com" />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone (optional)</label>
                    <input name="phone" value={form.phone} onChange={update} placeholder="+1 555 000 0000" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Street Address</label>
                  <input name="address" value={form.address} onChange={update} placeholder="123 Main Street" />
                  {errors.address && <span className="field-error">{errors.address}</span>}
                </div>
                <div className="form-row form-row-3">
                  <div className="form-group">
                    <label>City</label>
                    <input name="city" value={form.city} onChange={update} placeholder="New York" />
                    {errors.city && <span className="field-error">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input name="state" value={form.state} onChange={update} placeholder="NY" />
                    {errors.state && <span className="field-error">{errors.state}</span>}
                  </div>
                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input name="zip" value={form.zip} onChange={update} placeholder="10001" />
                    {errors.zip && <span className="field-error">{errors.zip}</span>}
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="form-section-title">Payment Details</h2>
                <div className="card-preview">
                  <span className="card-chip">💳</span>
                  <p className="card-number-preview">{form.cardNumber || "•••• •••• •••• ••••"}</p>
                  <div className="card-bottom">
                    <span>{form.cardName || "CARD HOLDER"}</span>
                    <span>{form.expiry || "MM/YY"}</span>
                  </div>
                </div>
                <div className="form-group">
                  <label>Name on Card</label>
                  <input name="cardName" value={form.cardName} onChange={update} placeholder="JOHN DOE" />
                  {errors.cardName && <span className="field-error">{errors.cardName}</span>}
                </div>
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={(e) => setForm((f) => ({ ...f, cardNumber: formatCard(e.target.value) }))}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  {errors.cardNumber && <span className="field-error">{errors.cardNumber}</span>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      name="expiry"
                      value={form.expiry}
                      onChange={(e) => setForm((f) => ({ ...f, expiry: formatExpiry(e.target.value) }))}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.expiry && <span className="field-error">{errors.expiry}</span>}
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      name="cvv"
                      value={form.cvv}
                      onChange={(e) => setForm((f) => ({ ...f, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                      placeholder="•••"
                      maxLength={4}
                    />
                    {errors.cvv && <span className="field-error">{errors.cvv}</span>}
                  </div>
                </div>
              </div>
            )}

            <div className="checkout-nav">
              {step > 0 && (
                <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>← Back</Button>
              )}
              <Button variant="primary" size="lg" onClick={nextStep}>
                {step === 1 ? "Place Order" : "Continue →"}
              </Button>
            </div>
          </div>

          {/* Order summary */}
          <div className="checkout-order-panel">
            <h3 className="summary-title">Your Order</h3>
            <div className="checkout-items">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="checkout-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p className="co-name">{item.name}</p>
                    <p className="co-meta">Size: {item.size} × {item.quantity}</p>
                  </div>
                  <span className="co-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <hr className="divider" />
            <div className="co-totals">
              <div className="co-row"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="co-row"><span>Shipping</span><span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="co-row"><span>Tax</span><span>${(totalPrice * 0.08).toFixed(2)}</span></div>
              <div className="co-row co-row-total"><span>Total</span><span>${total}</span></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="confirmation">
          <div className="confirmation-icon">✅</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you, <strong>{form.firstName}</strong>! Your order has been placed and will be shipped to <strong>{form.address}, {form.city}</strong>.</p>
          <p className="confirmation-total">Order Total: <strong>${total}</strong></p>
          <p className="confirmation-email">A confirmation has been sent to <strong>{form.email}</strong>.</p>
          <Button variant="primary" size="lg" onClick={() => navigate("/products")}>Continue Shopping</Button>
        </div>
      )}
    </div>
  );
}

export default Checkout;

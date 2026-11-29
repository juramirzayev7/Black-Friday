import { useEffect, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import { Link, Navigate, useLocation } from "react-router-dom";

import { EmptyBox, Loader } from "../../components/common/ui";
import { useAuth } from "../../context/auth-context";
import { useCart } from "../../context/cart-context";
import { useToast } from "../../context/toast-context";
import { usePageTitle } from "../../hooks/usePageTitle";
import { placeOrder } from "../../lib/orders";
import { cartTotals, freeShippingGap } from "../../lib/pricing";
import { formatPrice } from "../../lib/supabase";
import "./Checkout.css";

const EMPTY_FORM = { email: "", fullName: "", phone: "", address: "", city: "", note: "" };

function Checkout() {
  const { items, clear, loading } = useCart();
  const { user, displayName, loading: authLoading } = useAuth();
  const toast = useToast();
  const location = useLocation();
  usePageTitle("Checkout");

  const [form, setForm] = useState(EMPTY_FORM);
  const [giftWrap, setGiftWrap] = useState(Boolean(location.state?.giftWrap));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [placed, setPlaced] = useState(null);

  // The session resolves after the first render, so the fields are seeded from
  // an effect — reading user?.email during render left them empty whenever the
  // session arrived late.
  useEffect(() => {
    if (!user) return;
    setForm((f) => ({
      ...f,
      email: f.email || user.email || "",
      fullName: f.fullName || displayName || "",
    }));
  }, [user, displayName]);

  // Guests cannot check out: place_order() is granted to authenticated only, so
  // the form has to send them to the sign-in page no matter how it is submitted.
  if (!authLoading && !user) {
    return <Navigate to="/account" replace state={{ from: "/checkout" }} />;
  }

  if (loading || authLoading) return <Loader label="Loading checkout..." />;

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const summary = cartTotals(items, { giftWrap });
  const gap = freeShippingGap(summary.subtotal);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // the old code only guarded the button's onClick, so pressing Enter in a
    // field skipped the guest check entirely
    if (!user) return;
    if (busy || !items.length) return;

    setBusy(true);
    setError(null);
    try {
      const order = await placeOrder({
        items,
        email: form.email,
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        city: form.city,
        note: form.note,
        giftWrap,
      });
      setPlaced(order);
      toast.success(`Order #${order.id} placed.`);
      await clear();
    } catch (err) {
      setError(err.message ?? "Could not place the order.");
    } finally {
      setBusy(false);
    }
  };

  if (placed) {
    return (
      <div className="checkout-page">
        <div className="checkout-success">
          <FiCheckCircle className="checkout-success-icon" aria-hidden="true" />
          <h1>Order placed!</h1>
          <p>
            Thanks {form.fullName || displayName || "for your order"}. We sent a
            confirmation to <strong>{form.email}</strong>.
          </p>
          <div className="order-summary-box">
            <div className="summary-row">
              <span>Order number</span>
              <span>#{placed.id}</span>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(placed.subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>
                {Number(placed.shipping) === 0 ? "Free" : formatPrice(placed.shipping)}
              </span>
            </div>
            <div className="summary-row">
              <span>Gift wrap</span>
              <span>
                {Number(placed.gift_wrap) === 0 ? "-" : formatPrice(placed.gift_wrap)}
              </span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPrice(placed.total)}</span>
            </div>
          </div>
          <div className="checkout-actions">
            <Link to="/shop" className="checkout-btn">
              CONTINUE SHOPPING
            </Link>
            <Link to="/orders" className="checkout-btn shop-now-link">
              VIEW MY ORDERS
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="checkout-page">
        <EmptyBox title="There is nothing to check out.">
          <Link to="/products" className="shop-link">
            Browse Products
          </Link>
        </EmptyBox>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h1 className="checkout-title">Checkout</h1>
        <p className="checkout-subtitle">Ordering as {displayName}.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2 className="checkout-section-title">Delivery details</h2>

          <div className="checkout-field">
            <label className="account-label" htmlFor="co-email">
              Email
            </label>
            <input
              id="co-email"
              type="email"
              className="account-input"
              value={form.email}
              onChange={update("email")}
              required
            />
          </div>

          <div className="checkout-field">
            <label className="account-label" htmlFor="co-name">
              Full name
            </label>
            <input
              id="co-name"
              type="text"
              className="account-input"
              value={form.fullName}
              onChange={update("fullName")}
              required
            />
          </div>

          <div className="checkout-field">
            <label className="account-label" htmlFor="co-phone">
              Phone
            </label>
            <input
              id="co-phone"
              type="tel"
              className="account-input"
              value={form.phone}
              onChange={update("phone")}
              required
            />
          </div>

          <div className="checkout-field">
            <label className="account-label" htmlFor="co-address">
              Address
            </label>
            <input
              id="co-address"
              type="text"
              className="account-input"
              value={form.address}
              onChange={update("address")}
              required
            />
          </div>

          <div className="checkout-field">
            <label className="account-label" htmlFor="co-city">
              City
            </label>
            <input
              id="co-city"
              type="text"
              className="account-input"
              value={form.city}
              onChange={update("city")}
              required
            />
          </div>

          <div className="checkout-field">
            <label className="account-label" htmlFor="co-note">
              Order note (optional)
            </label>
            <textarea
              id="co-note"
              className="account-input checkout-textarea"
              value={form.note}
              onChange={update("note")}
            />
          </div>

          <div className="checkout-field">
            <label className="account-remember" htmlFor="co-gift">
              <input
                id="co-gift"
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
              />
              Pack in a Gift Box ({formatPrice(summary.giftWrap)})
            </label>
          </div>

          {error && (
            <p className="help-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="account-submit-btn" disabled={busy}>
            {busy ? "PLACING ORDER..." : `PLACE ORDER — ${formatPrice(summary.total)}`}
          </button>
          {gap > 0 && (
            <p className="help-guest-note">
              Add {formatPrice(gap)} more to qualify for free shipping.
            </p>
          )}
        </form>

        <div className="order-summary-section">
          <div className="order-summary-box">
            <h3 className="summary-title">Order Summary</h3>
            {items.map((item) => (
              <div className="checkout-line" key={`${item.id}-${item.variant ?? ""}`}>
                <img src={item.image} alt="" />
                <div>
                  <p className="checkout-line-name">{item.name}</p>
                  {item.variant && (
                    <p className="checkout-line-qty">{item.variant}</p>
                  )}
                  <p className="checkout-line-qty">
                    {item.quantity} x {formatPrice(item.price)}
                  </p>
                </div>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(summary.subtotal)}</span>
            </div>
            {summary.savings > 0 && (
              <div className="summary-row">
                <span>You save</span>
                <span>-{formatPrice(summary.savings)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Shipping</span>
              <span>
                {summary.shipping === 0 ? "Free" : formatPrice(summary.shipping)}
              </span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>{formatPrice(summary.tax)}</span>
            </div>
            {giftWrap && (
              <div className="summary-row">
                <span>Gift wrap</span>
                <span>{formatPrice(summary.giftWrap)}</span>
              </div>
            )}
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPrice(summary.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;

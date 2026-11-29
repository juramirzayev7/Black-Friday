import { useState } from "react";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

import { EmptyBox, ErrorBox, Loader } from "../../components/common/ui";
import { useCart } from "../../context/cart-context";
import { useToast } from "../../context/toast-context";
import { usePageTitle } from "../../hooks/usePageTitle";
import { cartTotals, freeShippingGap } from "../../lib/pricing";
import { formatPrice } from "../../lib/supabase";
import "./Cart.css";

function Cart() {
  const { items, count, totals, setQuantity, removeItem, loading, error, isGuest } =
    useCart();
  const toast = useToast();
  const [giftWrap, setGiftWrap] = useState(false);
  usePageTitle("My cart");

  if (loading) return <Loader label="Loading your cart..." />;

  // gift wrap is chosen here, so it is added on top of the shared totals
  const summary = cartTotals(items, { giftWrap });
  const gap = freeShippingGap(summary.subtotal);

  const change = async (product, next) => {
    try {
      await setQuantity(product.id, next, product.variant);
    } catch (err) {
      toast.error(err);
    }
  };

  const drop = async (product) => {
    try {
      await removeItem(product.id, product.variant);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className="cart-section">
      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title">My Cart</h1>
          <p className="cart-subtitle">Review your items</p>
        </div>

        <div className="cart-items-count">
          <span className="items-label">Number of Items</span>
          <span className="items-count">{count}</span>
        </div>

        {error && <ErrorBox error={error} />}

        <div className="cart-wrapper">
          <div className="cart-items-section">
            {items.length === 0 ? (
              <EmptyBox title="Your cart is empty.">
                <Link to="/products" className="shop-link">
                  Browse Products
                </Link>
              </EmptyBox>
            ) : (
              items.map((product) => (
                <div key={`${product.id}-${product.variant ?? ""}`} className="cart-item">
                  <div className="cart-item-image">
                    <Link to={`/product/${product.id}`}>
                      <img src={product.image} alt={product.name} />
                    </Link>
                  </div>
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    {product.variant && (
                      <p className="cart-item-variant">{product.variant}</p>
                    )}
                    <div className="cart-item-meta">
                      <span className="cart-item-price">{formatPrice(product.price)}</span>
                    </div>
                    <div className="cart-qty">
                      <button
                        type="button"
                        onClick={() => change(product, product.quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <FiMinus aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{product.quantity}</span>
                      <button
                        type="button"
                        onClick={() => change(product, product.quantity + 1)}
                        disabled={product.quantity >= product.stock}
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <FiPlus aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">
                    <span className="cart-item-price">
                      {formatPrice(product.price * product.quantity)}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => drop(product)}
                    aria-label={`Remove ${product.name} from the cart`}
                  >
                    <FiTrash2 aria-hidden="true" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="order-summary-section">
            <div className="order-summary-box">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-row">
                <span>Price</span>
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
              <div className="summary-row gift-wrap">
                <label htmlFor="cart-gift-wrap">
                  <input
                    id="cart-gift-wrap"
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                  />
                  Pack in a Gift Box
                </label>
                <span>{formatPrice(summary.giftWrap)}</span>
              </div>
              <div className="summary-row total">
                <span>Total Price</span>
                <span>{formatPrice(summary.total)}</span>
              </div>

              {items.length > 0 && gap > 0 && (
                <p className="cart-guest-note">
                  Add {formatPrice(gap)} more for free shipping.
                </p>
              )}

              {items.length === 0 ? (
                <Link to="/shop" className="checkout-btn shop-now-link">
                  SHOP NOW
                </Link>
              ) : (
                <Link
                  to="/checkout"
                  state={{ giftWrap }}
                  className="checkout-btn shop-now-link"
                >
                  CHECKOUT NOW
                </Link>
              )}
              {isGuest && (
                <p className="cart-guest-note">
                  You are shopping as a guest. Your cart is saved in this
                  browser — <Link to="/account">sign in</Link> to sync it across
                  devices.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;

import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

import { EmptyBox, ErrorBox, Loader } from "../../components/common/ui";
import { useCart } from "../../context/cart-context";
import { useToast } from "../../context/toast-context";
import { useWishlist } from "../../context/wishlist-context";
import { usePageTitle } from "../../hooks/usePageTitle";
import { cartTotals } from "../../lib/pricing";
import { formatPrice } from "../../lib/supabase";
import "./Like.css";

function Like() {
  const { items, count, totals, remove, loading, error, isGuest } = useWishlist();
  const { addItem } = useCart();
  const toast = useToast();
  const [giftBox, setGiftBox] = useState(false);
  const [busy, setBusy] = useState(false);
  usePageTitle("My wishlist");

  if (loading) return <Loader label="Loading your wishlist..." />;

  // the fee constants come from lib/pricing.js, which is also what the SQL
  // function uses — they used to be copy-pasted as 10.9 in three places
  const summary = cartTotals(items, { giftWrap: giftBox });

  // each item is removed only after it really reached the cart, so a failed
  // write no longer throws the product away
  const moveAllToCart = async () => {
    setBusy(true);
    let moved = 0;
    for (const product of items) {
      try {
        await addItem(product);
        await remove(product);
        moved += 1;
      } catch (err) {
        toast.error(`${product.name}: ${err.message ?? "could not be added"}`);
      }
    }
    setBusy(false);
    if (moved) toast.success(`${moved} item(s) moved to your cart.`);
  };

  const addOne = async (product) => {
    try {
      await addItem(product);
      toast.success(`${product.name} added to your cart.`);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className="like-section">
      <div className="like-container">
        <div className="like-header">
          <h1 className="like-title">My Likes</h1>
          <p className="like-subtitle">Your favorite products</p>
        </div>

        <div className="like-items-count">
          <span className="items-label">Number of Items</span>
          <span className="items-count">{count}</span>
        </div>

        {error && <ErrorBox error={error} />}

        <div className="like-wrapper">
          <div className="like-items-section">
            {items.length === 0 ? (
              <EmptyBox title="No liked products yet.">
                <Link to="/products" className="shop-link">
                  Browse Products
                </Link>
              </EmptyBox>
            ) : (
              <>
                {items.map((product) => (
                  <div key={product.id} className="like-item">
                    <div className="like-item-image">
                      <Link to={`/product/${product.id}`}>
                        <img src={product.image} alt={product.name} />
                      </Link>
                    </div>
                    <div className="like-item-details">
                      <h3 className="like-item-name">
                        <Link to={`/product/${product.id}`}>{product.name}</Link>
                      </h3>
                      <div className="like-item-meta">
                        <span className="like-item-price">
                          {formatPrice(product.price)}
                        </span>
                        {product.oldPrice && (
                          <span className="like-item-old-price">
                            {formatPrice(product.oldPrice)}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="like-add-to-cart"
                        onClick={() => addOne(product)}
                        disabled={product.stock === 0}
                      >
                        Add to Cart
                      </button>
                    </div>
                    <div className="like-item-total">{formatPrice(product.price)}</div>
                    <button
                      type="button"
                      className="like-remove-btn"
                      onClick={() => remove(product)}
                      aria-label={`Remove ${product.name} from your wishlist`}
                    >
                      <FiTrash2 aria-hidden="true" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="like-move-all"
                  onClick={moveAllToCart}
                  disabled={busy}
                >
                  {busy ? "MOVING..." : "MOVE ALL TO CART"}
                </button>
              </>
            )}
          </div>

          <div className="order-summary-section">
            <div className="order-summary-box">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-row">
                <span>Price</span>
                <span>{formatPrice(totals.price)}</span>
              </div>
              {totals.savings > 0 && (
                <div className="summary-row">
                  <span>You save</span>
                  <span>-{formatPrice(totals.savings)}</span>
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
                <label htmlFor="like-gift-wrap">
                  <input
                    id="like-gift-wrap"
                    type="checkbox"
                    checked={giftBox}
                    onChange={(e) => setGiftBox(e.target.checked)}
                  />
                  Pack in a Gift Box
                </label>
                <span>{formatPrice(summary.giftWrap)}</span>
              </div>
              <div className="summary-row total">
                <span>Total Price</span>
                <span>{formatPrice(summary.total)}</span>
              </div>
              {items.length === 0 ? (
                <Link to="/shop" className="checkout-btn shop-now-link">
                  SHOP NOW
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    className="checkout-btn shop-now-link"
                    onClick={moveAllToCart}
                    disabled={busy}
                  >
                    MOVE TO CART
                  </button>
                  <Link
                    to="/checkout"
                    state={{ giftWrap: giftBox }}
                    className="checkout-btn shop-now-link"
                    style={{ marginTop: 8 }}
                  >
                    CHECKOUT NOW
                  </Link>
                </>
              )}
              {isGuest && (
                <p className="cart-guest-note">
                  Saved in this browser only. <Link to="/account">Sign in</Link>{" "}
                  to keep your wishlist on your account.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Like;

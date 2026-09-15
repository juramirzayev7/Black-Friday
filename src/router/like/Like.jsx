import { FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./Like.css";

function parsePrice(priceStr) {
  if (!priceStr) return 0;
  return parseFloat(priceStr.replace(/[₹,]/g, "")) || 0;
}

function Like({ likedProducts, removeFromLike }) {
  const [giftBox, setGiftBox] = useState(false);
  const totalPrice = likedProducts.reduce((sum, item) => sum + parsePrice(item.price), 0);
  const discount = likedProducts.reduce((sum, item) => {
    if (item.oldPrice) return sum + (parsePrice(item.oldPrice) - parsePrice(item.price));
    return sum;
  }, 0);
  const shipping = likedProducts.length > 0 ? 0 : 0;
  const tax = 0;
  const total = totalPrice + (giftBox ? 10.9 : 0);

  return (
    <div className="like-section">
      <div className="like-container">
        <div className="like-header">
          <h1 className="like-title">My Likes</h1>
          <p className="like-subtitle">Your favorite products</p>
        </div>

        <div className="like-items-count">
          <span className="items-label">Number of Items</span>
          <span className="items-count">{likedProducts.length}</span>
        </div>

        <div className="like-wrapper">
          <div className="like-items-section">
            {likedProducts.length === 0 ? (
              <div className="empty-likes">
                <p>No liked products yet.</p>
                <Link to="/products" className="shop-link">Browse Products</Link>
              </div>
            ) : (
              likedProducts.map((product) => (
                <div key={product.id} className="like-item">
                  <div className="like-item-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="like-item-details">
                    <h3 className="like-item-name">{product.name}</h3>
                    <div className="like-item-meta">
                      <span className="like-item-price">{product.price}</span>
                    </div>
                  </div>
                  <div className="like-item-total">{product.price}</div>
                  <button
                    className="like-remove-btn"
                    onClick={() => removeFromLike(product.id)}
                  >
                    <FiTrash2 />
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
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Discount price</span>
                <span>-₹{discount.toFixed(2)}</span>
              </div>
              <div className="summary-row gift-wrap">
                <label>
                  <input
                    type="checkbox"
                    checked={giftBox}
                    onChange={(e) => setGiftBox(e.target.checked)}
                  />
                  Pack in a Gift Box
                </label>
                <span>₹10.90</span>
              </div>
              <div className="summary-row total">
                <span>Total Price</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <Link to="/shop" className="checkout-btn shop-now-link">SHOP NOW</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Like;

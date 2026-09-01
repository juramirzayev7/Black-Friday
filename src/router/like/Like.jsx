import { FiTrash2 } from "react-icons/fi";
import "./Like.css";

function Like({ likedProducts }) {
  return (
    <div className="like-section">
      <div className="like-container">
        <div className="like-header">
          <h1 className="like-title">My Likes</h1>
          <p className="like-subtitle">Let's create your account</p>
        </div>

        <div className="like-items-count">
          <span className="items-label">Number of Items</span>
          <span className="items-count">{likedProducts.length}</span>
        </div>

        <div className="like-wrapper">
          <div className="like-items-section">
            {likedProducts.map((product) => (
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
                <div className="like-item-quantity">
                  <button className="qty-btn">−</button>
                  <span className="qty-value">1</span>
                  <button className="qty-btn">+</button>
                </div>
                <div className="like-item-total">{product.price}</div>
                <button className="like-remove-btn">
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>

          <div className="order-summary-section">
            <div className="order-summary-box">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-row">
                <span>Price</span>
                <span>₹99.23</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>₹0</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>₹0</span>
              </div>
              <div className="summary-row">
                <span>Discount price</span>
                <span>₹47.10</span>
              </div>
              <div className="summary-row gift-wrap">
                <label>
                  <input type="checkbox" />
                  Pack in a Gift Box
                </label>
                <span>₹10.90</span>
              </div>
              <div className="summary-row total">
                <span>Total Price</span>
                <span>₹110.13</span>
              </div>
              <button className="checkout-btn">SHOP NOW</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Like;

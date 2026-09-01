import { FiTrash2 } from "react-icons/fi";
import "./Cart.css";

function Cart({ cartProducts }) {
  return (
    <div className="cart-section">
      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title">My Cart</h1>
          <p className="cart-subtitle">Let's create your account</p>
        </div>

        <div className="cart-items-count">
          <span className="items-label">Number of Items</span>
          <span className="items-count">{cartProducts.length}</span>
        </div>

        <div className="cart-wrapper">
          <div className="cart-items-section">
            {cartProducts.map((product) => (
              <div key={product.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{product.name}</h3>
                  <div className="cart-item-meta">
                    <span className="cart-item-price">{product.price}</span>
                  </div>
                </div>
                <div className="cart-item-quantity">
                  <button className="qty-btn">-</button>
                  <span className="qty-value">1</span>
                  <button className="qty-btn">+</button>
                </div>
                <div className="cart-item-total">
                  <span className="cart-item-price">{product.price}</span>
                </div>
                <button className="cart-remove-btn">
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

export default Cart;

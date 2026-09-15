import { FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./Cart.css";

function parsePrice(priceStr) {
  if (!priceStr) return 0;
  return parseFloat(priceStr.replace(/[₹,]/g, "")) || 0;
}

function Cart({ cartProducts, removeFromCart }) {
  const [giftBox, setGiftBox] = useState(false);
  const totalPrice = cartProducts.reduce((sum, item) => sum + parsePrice(item.price), 0);
  const discount = cartProducts.reduce((sum, item) => {
    if (item.oldPrice) return sum + (parsePrice(item.oldPrice) - parsePrice(item.price));
    return sum;
  }, 0);
  const shipping = cartProducts.length > 0 ? 0 : 0;
  const tax = 0;
  const total = totalPrice + (giftBox ? 10.9 : 0);

  return (
    <div className="cart-section">
      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title">My Cart</h1>
          <p className="cart-subtitle">Review your items</p>
        </div>

        <div className="cart-items-count">
          <span className="items-label">Number of Items</span>
          <span className="items-count">{cartProducts.length}</span>
        </div>

        <div className="cart-wrapper">
          <div className="cart-items-section">
            {cartProducts.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty.</p>
                <Link to="/products" className="shop-link">Browse Products</Link>
              </div>
            ) : (
              cartProducts.map((product) => (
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
                  <div className="cart-item-total">
                    <span className="cart-item-price">{product.price}</span>
                  </div>
                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(product.id)}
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

export default Cart;

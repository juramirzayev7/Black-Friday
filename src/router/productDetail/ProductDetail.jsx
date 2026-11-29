import { AiFillStar } from "react-icons/ai";
import { FaTag } from "react-icons/fa6";
import {
  FiCheckCircle,
  FiFileText,
  FiHeart,
  FiMessageSquare,
  FiShoppingCart,
  FiTruck,
} from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";

import { ErrorBox, Loader } from "../../components/common/ui";
import { useAuth } from "../../context/auth-context";
import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { useAsync } from "../../hooks/useAsync";
import { fetchProductById } from "../../lib/products";
import { addReview, fetchReviews } from "../../lib/reviews";
import { formatPrice } from "../../lib/supabase";
import ProductCatalog from "../product/ProductGrid";
import "./ProductDetail.css";

const tabsList = ["DESCRIPTION", "ADDITIONAL INFORMATION", "SPECIFICATION", "REVIEW"];

function ProductDetail() {
  const { id } = useParams();
  const { user, displayName } = useAuth();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();

  const [activeTab, setActiveTab] = useState(0);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(0);
  const [memory, setMemory] = useState(0);
  const [storage, setStorage] = useState(0);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewState, setReviewState] = useState(null);

  const { data: product, loading, error, reload } = useAsync(
    () => fetchProductById(id),
    [id],
  );
  const { data: reviews, reload: reloadReviews } = useAsync(
    () => fetchReviews(id),
    [id],
  );

  if (loading) return <Loader label="Loading product..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>Product not found</h1>
        <p>The product you are looking for does not exist.</p>
        <Link to="/shop" className="not-found-btn">
          Browse Products
        </Link>
      </div>
    );
  }

  const gallery = product.images.length ? product.images : [product.image];
  const discountPercent =
    product.oldPrice > 0
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  const submitReview = async (e) => {
    e.preventDefault();
    setReviewState(null);
    try {
      await addReview({
        productId: product.id,
        userId: user?.id,
        userName: displayName,
        rating: reviewRating,
        comment: reviewText,
      });
      setReviewText("");
      setReviewState("Your review has been saved.");
      reloadReviews();
      reload();
    } catch (err) {
      setReviewState(err.message ?? "Could not save the review.");
    }
  };

  return (
    <div className="product-detail-section">
      <div className="detail-container">
        <div className="detail-image-wrapper">
          <div className="main-image-box">
            <img src={gallery[0]} alt={product.name} className="main-image" />
            {discountPercent > 0 && (
              <span className="main-image-discount">-{discountPercent}%</span>
            )}
          </div>
          <div className="thumbnail-gallery">
            {Array.from({ length: 4 }, (_, i) => (
              <img
                key={i}
                src={gallery[i % gallery.length]}
                alt={`${product.name} view ${i + 1}`}
                className={`thumb-image ${i === 0 ? "active" : ""}`}
              />
            ))}
          </div>
        </div>
        <div className="detail-info-wrapper">
          <div className="rating-section">
            <div className="stars-group">
              {Array.from({ length: 5 }, (_, i) => (
                <AiFillStar
                  key={i}
                  className="star-icon"
                  style={{
                    opacity: i < Math.round(product.rating) ? 1 : 0.25,
                  }}
                />
              ))}
            </div>
            <span className="rating-text">
              {Number(product.rating).toFixed(1)} Star Rating (
              {product.reviewCount.toLocaleString("en-US")} User feedback)
            </span>
          </div>
          <h1 className="product-title">{product.name}</h1>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Sku:</span>
              <span className="info-value">{product.sku || "-"}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Availability:</span>
              <span
                className={`info-value ${product.stock > 0 ? "in-stock" : "out-stock"}`}
              >
                {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Brand:</span>
              <span className="info-value">{product.brand || "-"}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Category:</span>
              <span className="info-value">{product.category || "Electronics"}</span>
            </div>
          </div>
          <div className="price-section">
            <div className="price-main">
              <span className="price-current">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="price-old">{formatPrice(product.oldPrice)}</span>
              )}
            </div>
            <p className="price-note">
              or Get it for{" "}
              <span className="installment">
                {formatPrice((product.price * 12) / 12)} x 12 months
              </span>
            </p>
          </div>

          <div className="options-section">
            <div className="option-group">
              <label className="option-label">Color</label>
              <div className="color-options">
                <button
                  className={`${color === 0 ? "color-btn active" : "color-btn"}`}
                  onClick={() => setColor(0)}
                  aria-label="Color option 1"
                ></button>
                <button
                  className={`${color === 1 ? "color-btn2 active" : "color-btn2"}`}
                  onClick={() => setColor(1)}
                  aria-label="Color option 2"
                ></button>
              </div>
            </div>

            <div className="option-group">
              <label className="option-label">Size</label>
              <select
                className="size-select"
                value={size}
                onChange={(e) => setSize(parseInt(e.target.value))}
              >
                <option value={0}>14-inch Liquid Retina XDR display</option>
                <option value={1}>16-inch Liquid Retina XDR display</option>
              </select>
            </div>
          </div>

          <div className="options-section">
            <div className="option-group">
              <label className="option-label">Memory</label>
              <select
                className="size-select"
                value={memory}
                onChange={(e) => setMemory(parseInt(e.target.value))}
              >
                <option value={0}>16GB unified memory</option>
                <option value={1}>32GB unified memory</option>
              </select>
            </div>

            <div className="option-group">
              <label className="option-label">Storage</label>
              <select
                className="size-select"
                value={storage}
                onChange={(e) => setStorage(parseInt(e.target.value))}
              >
                <option value={0}>1TB SSD Storage</option>
                <option value={1}>2TB SSD Storage</option>
              </select>
            </div>
          </div>
          <div className="action-section">
            <div className="quantity-box">
              <button
                className="qty-btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <input
                type="text"
                value={String(qty).padStart(2, "0")}
                className="qty-input"
                readOnly
              />
              <button
                className="qty-btn"
                onClick={() => setQty((q) => q + 1)}
                disabled={qty >= product.stock}
              >
                +
              </button>
            </div>

            <button
              className="btn-get-deal"
              onClick={() => addItem(product, qty)}
              disabled={product.stock === 0}
            >
              <span>
                <FaTag />
              </span>{" "}
              GET DEAL ({formatPrice(product.price)})
            </button>
            <button
              className="btn-add-cart"
              onClick={() => addItem(product, qty)}
              disabled={product.stock === 0}
            >
              <FiShoppingCart /> ADD
            </button>
            <button
              className={`btn-add-cart like-btn ${has(product) ? "active" : ""}`}
              onClick={() => toggle(product)}
            >
              <FiHeart /> {has(product) ? "LIKED" : "LIKE"}
            </button>
          </div>
        </div>
      </div>
      <div className="tabs-section">
        <div className="tabs-header">
          {tabsList.map((tab, i) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {i === 0 && <FiFileText />}
              {i === 1 && <FiCheckCircle />}
              {i === 2 && <FiFileText />}
              {i === 3 && <FiMessageSquare />}
              {tab}
            </button>
          ))}
        </div>

        <div className="tabs-content">
          {activeTab === 0 && (
            <div className="tab-pane">
              <div className="description-col">
                <h3>Description</h3>
                <p>{product.description}</p>
              </div>
              <div className="feature-col">
                <h3>Feature</h3>
                <ul className="feature-list">
                  <li>
                    <FiCheckCircle /> Free 1 Year Warranty
                  </li>
                  <li>
                    <FiTruck /> Free Shipping & Fasted Delivery
                  </li>
                  <li>
                    <FiCheckCircle /> 100% Money-back guarantee
                  </li>
                  <li>
                    <FiMessageSquare /> 24/7 Customer support
                  </li>
                  <li>
                    <FiCheckCircle /> Secure payment method
                  </li>
                </ul>
              </div>
              <div className="shipping-col">
                <h3>Shipping Information</h3>
                <ul className="shipping-list">
                  <li>
                    <strong>Courier:</strong> 2 - 4 days, free shipping
                  </li>
                  <li>
                    <strong>Local Shipping:</strong> up to one week, ₹19.00
                  </li>
                  <li>
                    <strong>UPS Ground Shipping:</strong> 4 - 6 days, ₹29.00
                  </li>
                  <li>
                    <strong>Unishop Global Export:</strong> 3 - 4 days, ₹39.00
                  </li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 1 && (
            <div className="tab-pane">
              <div className="description-col">
                <h3>Additional Information</h3>
                <p>
                  Product Id: {product.id}
                  <br />
                  Category: {product.category || "Electronics Devices"}
                  <br />
                  Brand: {product.brand || "-"}
                  <br />
                  Warranty: 1 Year Manufacturer Warranty
                  <br />
                  Country of Origin: USA
                </p>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div className="tab-pane">
              <div className="description-col">
                <h3>Specification</h3>
                <p>
                  Material: Aluminium Alloy
                  <br />
                  Color Options: Available in multiple colors
                  <br />
                  Connectivity: Bluetooth 5.0 / Wi-Fi 6
                  <br />
                  Battery: Up to 20 hours usage
                  <br />
                  Weight: 1.4 kg
                </p>
              </div>
            </div>
          )}
          {activeTab === 3 && (
            <div className="tab-pane review-pane">
              <div className="description-col">
                <h3>Customer Reviews</h3>
                {(reviews ?? []).length === 0 && (
                  <p>No written reviews yet. Be the first to review this product.</p>
                )}
                {(reviews ?? []).map((r) => (
                  <div className="review-item" key={r.id}>
                    <div className="review-item-head">
                      <strong>{r.user_name}</strong>
                      <span className="review-item-stars">
                        {"★".repeat(r.rating)}
                        {"☆".repeat(5 - r.rating)}
                      </span>
                    </div>
                    <p>{r.comment}</p>
                    <small>
                      {new Date(r.created_at).toLocaleDateString("en-GB")}
                    </small>
                  </div>
                ))}
              </div>
              <div className="review-form-col">
                <h3>Write a review</h3>
                {user ? (
                  <form className="review-form" onSubmit={submitReview}>
                    <label className="account-label" htmlFor="review-rating">
                      Rating
                    </label>
                    <select
                      id="review-rating"
                      className="size-select"
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} star{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                    <label className="account-label" htmlFor="review-comment">
                      Your review
                    </label>
                    <textarea
                      id="review-comment"
                      className="account-input review-textarea"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      required
                    />
                    <button type="submit" className="account-submit-btn">
                      POST REVIEW
                    </button>
                    {reviewState && <p className="review-state">{reviewState}</p>}
                  </form>
                ) : (
                  <p>
                    <Link to="/account" className="not-found-btn">
                      Sign in to write a review
                    </Link>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <ProductCatalog />
    </div>
  );
}

export default ProductDetail;

import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiShoppingCart,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
  FiSearch,
  FiStar,
} from "react-icons/fi";
import {
  FaLaptop,
  FaMobileAlt,
  FaHeadphones,
  FaCamera,
  FaGamepad,
  FaClock,
  FaTshirt,
  FaGem,
} from "react-icons/fa";
import {
  AiFillStar,
  AiOutlineStar,
} from "react-icons/ai";
import { shopProductsData } from "../../mock";
import "./Shop.css";

const categories = [
  { id: 1, name: "Computer & Laptop", icon: <FaLaptop />, count: 120 },
  { id: 2, name: "SmartPhone", icon: <FaMobileAlt />, count: 85 },
  { id: 3, name: "Headphones", icon: <FaHeadphones />, count: 64 },
  { id: 4, name: "Camera & Photo", icon: <FaCamera />, count: 43 },
  { id: 5, name: "Gaming", icon: <FaGamepad />, count: 78 },
  { id: 6, name: "TV & Homes", icon: <FaClock />, count: 56 },
  { id: 7, name: "Fashion", icon: <FaTshirt />, count: 92 },
  { id: 8, name: "Jewelry", icon: <FaGem />, count: 37 },
];

const shopProducts = shopProductsData;

function Shop({ addLike, addToCart }) {
  return (
    <div className="shop-page">
      <div className="shop-hero">
        <div className="shop-hero-content">
          <span className="shop-hero-badge">WELCOME TO SHOP</span>
          <h1 className="shop-hero-title">Discover Amazing Products</h1>
          <p className="shop-hero-desc">
            Browse our wide selection of electronics, gadgets, fashion and more.
            Find the best deals with exclusive discounts.
          </p>
          <div className="shop-hero-stats">
            <div className="stat-item">
              <FiShoppingCart className="stat-icon" />
              <div>
                <span className="stat-num">10K+</span>
                <span className="stat-label">Products</span>
              </div>
            </div>
            <div className="stat-item">
              <FiTruck className="stat-icon" />
              <div>
                <span className="stat-num">Free</span>
                <span className="stat-label">Shipping</span>
              </div>
            </div>
            <div className="stat-item">
              <FiShield className="stat-icon" />
              <div>
                <span className="stat-num">100%</span>
                <span className="stat-label">Secure</span>
              </div>
            </div>
            <div className="stat-item">
              <FiHeadphones className="stat-icon" />
              <div>
                <span className="stat-num">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shop-features-bar">
        <div className="feature-item">
          <FiTruck className="feature-icon" />
          <div>
            <h4>Free Shipping</h4>
            <p>On orders over ₹500</p>
          </div>
        </div>
        <div className="feature-item">
          <FiRefreshCw className="feature-icon" />
          <div>
            <h4>Easy Returns</h4>
            <p>30 day return policy</p>
          </div>
        </div>
        <div className="feature-item">
          <FiShield className="feature-icon" />
          <div>
            <h4>Secure Payment</h4>
            <p>100% secure checkout</p>
          </div>
        </div>
        <div className="feature-item">
          <FiHeadphones className="feature-icon" />
          <div>
            <h4>24/7 Support</h4>
            <p>Dedicated support team</p>
          </div>
        </div>
      </div>

      <div className="shop-categories-section">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <Link to="/category" className="view-all-link">
            View All <FiArrowRight />
          </Link>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              key={cat.id}
              className="category-card"
            >
              <div className="category-icon">{cat.icon}</div>
              <h3 className="category-name">{cat.name}</h3>
              <span className="category-count">{cat.count} items</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="shop-products-section">
        <div className="section-header">
          <h2>All Products</h2>
          <Link to="/products" className="view-all-link">
            View All <FiArrowRight />
          </Link>
        </div>
        <div className="products-grid-shop">
          {shopProducts.map((product) => (
            <div key={product.id} className="shop-product-card">
              <div className="shop-product-image">
                <img src={product.image} alt={product.name} />
                <div className="shop-product-overlay">
                  <button
                    className="overlay-shop-btn"
                    onClick={() => addLike(product)}
                    title="Add to Wishlist"
                  >
                    <FiHeart />
                  </button>
                  <button
                    className="overlay-shop-btn"
                    onClick={() => addToCart(product)}
                    title="Add to Cart"
                  >
                    <FiShoppingCart />
                  </button>
                  <Link to={`/product/${product.id}`}>
                    <button className="overlay-shop-btn" title="Quick View">
                      <FiSearch />
                    </button>
                  </Link>
                </div>
              </div>
              <div className="shop-product-info">
                <div className="shop-product-rating">
                  <div className="stars-row">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} className="star-wrapper">
                        {i < Math.floor(product.rating) ? (
                          <AiFillStar className="star-filled" />
                        ) : (
                          <AiOutlineStar className="star-empty" />
                        )}
                      </span>
                    ))}
                  </div>
                  <span className="review-count">({product.reviews})</span>
                </div>
                <h3 className="shop-product-name">{product.name}</h3>
                <div className="shop-product-price">
                  {product.oldPrice && (
                    <span className="shop-old-price">{product.oldPrice}</span>
                  )}
                  <span className="shop-current-price">{product.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="shop-promo-banner">
        <div className="promo-banner-content">
          <span className="promo-banner-badge">SPECIAL OFFER</span>
          <h2>Up to 50% OFF on Electronics</h2>
          <p>Limited time offer. Don't miss out on these amazing deals.</p>
          <Link to="/products" className="promo-banner-btn">
            SHOP NOW <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Shop;

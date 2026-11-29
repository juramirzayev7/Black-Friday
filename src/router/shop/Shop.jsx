import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiRefreshCw,
  FiSearch,
  FiShield,
  FiShoppingCart,
  FiTruck,
  FiHeadphones,
} from "react-icons/fi";

import { ErrorBox, Loader, Stars } from "../../components/common/ui";
import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { useAsync } from "../../hooks/useAsync";
import { categoryIcon } from "../../lib/categoryIcons";
import { fetchCategoriesWithCounts, fetchProducts } from "../../lib/products";
import { formatPriceShort } from "../../lib/supabase";
import "./Shop.css";

function Shop() {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();

  const categories = useAsync(fetchCategoriesWithCounts, []);
  const products = useAsync(() => fetchProducts({ sort: "new" }), []);

  const list = products.data ?? [];
  const total = list.length;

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
                <span className="stat-num">{total}+</span>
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
        {categories.loading && <Loader label="Loading categories..." />}
        {categories.error && (
          <ErrorBox error={categories.error} onRetry={categories.reload} />
        )}
        <div className="categories-grid">
          {(categories.data ?? []).map((cat) => {
            const Icon = categoryIcon(cat.icon);
            return (
              <Link
                to={`/products?category=${encodeURIComponent(cat.slug)}`}
                key={cat.slug}
                className="category-card"
              >
                <div className="category-icon">
                  <Icon />
                </div>
                <h3 className="category-name">{cat.name}</h3>
                <span className="category-count">{cat.count} items</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="shop-products-section">
        <div className="section-header">
          <h2>All Products</h2>
          <Link to="/products" className="view-all-link">
            View All <FiArrowRight />
          </Link>
        </div>
        {products.loading && <Loader label="Loading products..." />}
        {products.error && (
          <ErrorBox error={products.error} onRetry={products.reload} />
        )}
        <div className="products-grid-shop">
          {list.map((product) => (
            <div key={product.id} className="shop-product-card">
              <div className="shop-product-image">
                <img src={product.image} alt={product.name} />
                <div className="shop-product-overlay">
                  <button
                    className={`overlay-shop-btn ${has(product) ? "active" : ""}`}
                    onClick={() => toggle(product)}
                    title="Add to Wishlist"
                  >
                    <FiHeart />
                  </button>
                  <button
                    className="overlay-shop-btn"
                    onClick={() => addItem(product)}
                    title="Add to Cart"
                    disabled={product.stock === 0}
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
                  <Stars value={product.rating} className="stars-row" />
                  <span className="review-count">({product.reviewCount})</span>
                </div>
                <h3 className="shop-product-name">{product.name}</h3>
                <div className="shop-product-price">
                  {product.oldPrice && (
                    <span className="shop-old-price">
                      {formatPriceShort(product.oldPrice)}
                    </span>
                  )}
                  <span className="shop-current-price">
                    {formatPriceShort(product.price)}
                  </span>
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

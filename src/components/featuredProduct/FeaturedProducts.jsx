import { FiArrowRight, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";

import promoItem from "../../assets/Image (22).svg";
import { ErrorBox, Loader, Stars } from "../common/ui";
import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { useAsync } from "../../hooks/useAsync";
import { fetchFeatured } from "../../lib/products";
import { formatPriceShort } from "../../lib/supabase";
import "./FeaturedProducts.css";

const ALL = "All Product";

const FeaturedProducts = () => {
  const [activeCat, setActiveCat] = useState(ALL);
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { data, loading, error, reload } = useAsync(fetchFeatured, []);

  const featured = useMemo(() => data ?? [], [data]);

  // tabs are built from whatever categories the featured products actually have
  const tabs = useMemo(() => {
    const seen = new Map();
    for (const p of featured) {
      if (p.categorySlug && !seen.has(p.categorySlug)) {
        seen.set(p.categorySlug, p.category);
      }
    }
    return [ALL, ...seen.values()];
  }, [featured]);

  const filtered =
    activeCat === ALL
      ? featured
      : featured.filter((p) => p.category === activeCat);

  return (
    <div className="featured-section">
      <div className="left-promo-banner">
        <p className="promo-subtitle">COMPUTER & ACCESSORIES</p>
        <h3 className="promo-title">32% Discount</h3>
        <p className="promo-desc">For all ellectronics products</p>

        <div className="promo-timer-row">
          <span className="timer-label">Offers ends in:</span>
          <span className="timer-badge">ENDS OF CHRISTMAS</span>
        </div>

        <Link to="/shop" className="promo-shop-btn">
          SHOP NOW <FiArrowRight />
        </Link>

        <div className="promo-img-box">
          <img src={promoItem} alt="Promo Items" className="promo-img" />
        </div>
      </div>
      <div className="right-products-box">
        <div className="products-menu-header">
          <h2 className="section-main-title">Featured Products</h2>
          <div className="menu-links-row">
            {tabs.map((cat) => (
              <button
                key={cat}
                className={`menu-link ${activeCat === cat ? "active" : ""}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
            <Link to="/products" className="menu-browse-all">
              Browse All Product <FiArrowRight />
            </Link>
          </div>
        </div>
        {loading && <Loader label="Loading featured products..." />}
        {error && <ErrorBox error={error} onRetry={reload} />}
        {!loading && !error && filtered.length === 0 && (
          <p className="shop-catalog-empty">No products in this category yet.</p>
        )}
        <div className="featured-grid">
          {filtered.map((product) => (
            <div key={product.id} className="feat-card border-right border-bottom">
              <div className="feat-img-box">
                <img src={product.image} alt={product.name} className="feat-img" />
                <div className="feat-overlay">
                  <button
                    className={`feat-overlay-btn ${has(product) ? "active" : ""}`}
                    onClick={() => toggle(product)}
                    title="Add to Wishlist"
                  >
                    <FiHeart />
                  </button>
                  <button
                    className="feat-overlay-btn"
                    onClick={() => addItem(product)}
                    title="Add to Cart"
                  >
                    <FiShoppingCart />
                  </button>
                  <Link to={`/product/${product.id}`} className="feat-view-link">
                    View
                  </Link>
                </div>
              </div>
              <div className="feat-rating">
                <Stars value={product.rating} className="feat-stars" />
                <span className="feat-count">({product.reviewCount})</span>
              </div>
              <Link to={`/product/${product.id}`} className="feat-name-link">
                <h4 className="feat-name">{product.name}</h4>
              </Link>
              <div className="feat-price-box">
                {product.oldPrice && (
                  <span className="feat-old-price">
                    {formatPriceShort(product.oldPrice)}
                  </span>
                )}
                <span className="feat-price">{formatPriceShort(product.price)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;

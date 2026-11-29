import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FiArrowRight, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useState } from "react";
import item from "../../assets/Image (22).svg";
import { featuredProductsData } from "../../mock";
import "./FeaturedProducts.css";

const categories = ["All Product", "Smart Phone", "Laptop", "Headphone", "TV"];

const FeaturedProducts = ({ addLike, addToCart }) => {
  const [activeCat, setActiveCat] = useState("All Product");

  const filtered =
    activeCat === "All Product"
      ? featuredProductsData
      : featuredProductsData.filter((p) => p.category === activeCat);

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
          <img src={item} alt="Promo Items" className="promo-img" />
        </div>
      </div>
      <div className="right-products-box">
        <div className="products-menu-header">
          <h2 className="section-main-title">Featured Products</h2>
          <div className="menu-links-row">
            {categories.map((cat) => (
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
        <div className="featured-grid">
          {filtered.map((product) => (
            <div key={product.id} className="feat-card border-right border-bottom">
              <div className="feat-img-box">
                <img src={product.image} alt="" className="feat-img" />
                <div className="feat-overlay">
                  <button
                    className="feat-overlay-btn"
                    onClick={() => addLike(product)}
                    title="Add to Wishlist"
                  >
                    <FiHeart />
                  </button>
                  <button
                    className="feat-overlay-btn"
                    onClick={() => addToCart(product)}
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
                <div className="feat-stars">
                  {Array.from({ length: 5 }, (_, i) =>
                    i < product.rating ? (
                      <AiFillStar key={i} />
                    ) : (
                      <AiOutlineStar key={i} />
                    ),
                  )}
                </div>
                <span className="feat-count">({product.count})</span>
              </div>
              <Link to={`/product/${product.id}`} className="feat-name-link">
                <h4 className="feat-name">{product.name}</h4>
              </Link>
              <div className="feat-price-box">
                {product.oldPrice && (
                  <span className="feat-old-price">{product.oldPrice}</span>
                )}
                <span className="feat-price">{product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
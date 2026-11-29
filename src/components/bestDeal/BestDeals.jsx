import { AiFillStar } from "react-icons/ai";
import { FiArrowRight, FiEye, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";

import { ErrorBox, Loader } from "../common/ui";
import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { useAsync } from "../../hooks/useAsync";
import { fetchDeals } from "../../lib/products";
import { formatPriceShort } from "../../lib/supabase";
import "./BestDeals.css";

const BestDeals = () => {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { data: deals, loading, error, reload } = useAsync(fetchDeals, []);

  if (loading) return <Loader label="Loading best deals..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  const spotlight = deals.find((p) => p.tags.includes("spotlight"));
  const rest = deals.filter((p) => !spotlight || p.id !== spotlight.id);

  return (
    <div className="deals-section">
      <div className="deals-header">
        <div className="header-left">
          <h2 className="deals-title">Best Deals</h2>
          <span className="ends-text">Deals ends in</span>
          <div className="timer-box">16d : 21h : 57m : 23s</div>
        </div>
        <Link to="/products" className="browse-link">
          Browse All Product <FiArrowRight />
        </Link>
      </div>
      <div className="products-grid">
        {spotlight && (
          <div className="product-card large-card border-right border-bottom">
            <div className="card-overlay">
              <button
                className="overlay-btn btn-orange"
                onClick={() => toggle(spotlight)}
                title="Add to Wishlist"
              >
                <FiHeart />
              </button>
              <button
                className="overlay-btn"
                onClick={() => addItem(spotlight)}
                title="Add to Cart"
              >
                <FiShoppingCart />
              </button>
              <Link to={`/product/${spotlight.id}`}>
                <button className="overlay-btn" title="Quick view">
                  <FiEye />
                </button>
              </Link>
            </div>
            <div className="large-image-box">
              <img
                src={spotlight.image}
                alt={spotlight.name}
                className="img-large"
              />
            </div>
            <div className="rating-box">
              <div className="stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
              </div>
              <span className="rating-count">
                ({spotlight.reviewCount.toLocaleString("en-US")})
              </span>
            </div>
            <h3 className="product-name large-name">{spotlight.name}</h3>
            <div className="price-box large-price">
              {spotlight.oldPrice && (
                <span className="old-price">{formatPriceShort(spotlight.oldPrice)}</span>
              )}
              <span className="current-price-blue">
                {formatPriceShort(spotlight.price)}
              </span>
            </div>
            <p className="product-desc">{spotlight.description}</p>
            <div className="action-row">
              <button
                className="action-btn-circle"
                onClick={() => toggle(spotlight)}
                title="Add to Wishlist"
              >
                <FiHeart />
              </button>
              <button
                className="add-to-cart-btn"
                onClick={() => addItem(spotlight)}
              >
                <FiShoppingCart /> ADD TO CARD
              </button>
              <Link to={`/product/${spotlight.id}`}>
                <button className="action-btn-circle" title="View details">
                  <FiEye />
                </button>
              </Link>
            </div>
          </div>
        )}
        <div className="small-cards-wrapper">
          {rest.map((item) => (
            <div
              key={item.id}
              className="product-card small-card card-with-overlay"
            >
              <div className="card-overlay">
                <button
                  className={`overlay-btn ${has(item) ? "btn-orange" : ""}`}
                  onClick={() => toggle(item)}
                  title="Add to Wishlist"
                >
                  <FiHeart />
                </button>
                <button
                  className="overlay-btn"
                  onClick={() => addItem(item)}
                  title="Add to Cart"
                >
                  <FiShoppingCart />
                </button>
                <Link to={`/product/${item.id}`}>
                  <button className="overlay-btn" title="Quick view">
                    <FiEye />
                  </button>
                </Link>
              </div>
              <img src={item.image} alt={item.name} className="img-small" />
              <h3 className="product-name">{item.name}</h3>
              {item.oldPrice ? (
                <div className="price-box">
                  <span className="old-price">{formatPriceShort(item.oldPrice)}</span>
                  <span className="current-price-blue">{formatPriceShort(item.price)}</span>
                </div>
              ) : (
                <span className="price-text">{formatPriceShort(item.price)}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestDeals;

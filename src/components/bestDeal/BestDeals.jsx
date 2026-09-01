import { AiFillStar } from "react-icons/ai";
import { FiArrowRight, FiEye, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import ps5 from "../../assets/Image (8).svg";
import { bestDealsData } from "../../mock";
import "./BestDeals.css";

const BestDeals = ({ addLike, addToCart }) => {
  return (
    <div className="deals-section">
      <div className="deals-header">
        <div className="header-left">
          <h2 className="deals-title">Best Deals</h2>
          <span className="ends-text">Deals ends in</span>
          <div className="timer-box">16d : 21h : 57m : 23s</div>
        </div>
        <a href="#" className="browse-link">
          Browse All Product <FiArrowRight />
        </a>
      </div>
      <div className="products-grid">
        <div className="product-card large-card border-right border-bottom">
          <div className="card-overlay">
            <button className="overlay-btn btn-orange">
              <FiHeart />
            </button>
            <button className="overlay-btn">
              <FiShoppingCart />
            </button>
            <button className="overlay-btn">
              <FiEye />
            </button>
          </div>
          <div className="large-image-box">
            <img src={ps5} alt="PS5" className="img-large" />
          </div>
          <div className="rating-box">
            <div className="stars">
              <AiFillStar />
              <AiFillStar />
              <AiFillStar />
              <AiFillStar />
              <AiFillStar />
            </div>
            <span className="rating-count">(52,677)</span>
          </div>
          <h3 className="product-name large-name">
            Xbox Series S - 512GB SSD Console with Wireless Controller - EU
            Versio...
          </h3>
          <div className="price-box large-price">
            <span className="old-price">₹865.99</span>
            <span className="current-price-blue">₹442.12</span>
          </div>
          <p className="product-desc">
            Games built using the Xbox Series X|S development kit showcase
            unparalleled load times, visuals.
          </p>
          <div className="action-row">
            <button className="action-btn-circle">
              <FiHeart />
            </button>
            <button className="add-to-cart-btn">
              <FiShoppingCart /> ADD TO CARD
            </button>
            <button className="action-btn-circle">
              <FiEye />
            </button>
          </div>
        </div>
        <div className="small-cards-wrapper">
          {bestDealsData.map((item) => (
            <div
              key={item.id}
              className={`product-card small-card card-with-overlay`}
            >
              <div className="card-overlay">
                <button className="overlay-btn" onClick={() => addLike(item)}>
                  <FiHeart />
                </button>
                <button className="overlay-btn" onClick={() => addToCart(item)}>
                  <FiShoppingCart />
                </button>
                <Link to={`/product/${item.id}`}>
                  <button className="overlay-btn">
                    <FiEye />
                  </button>
                </Link>
              </div>
              <img src={item.image} alt={item.name} className="img-small" />
              <h3 className="product-name">{item.name}</h3>
              {item.oldPrice ? (
                <div className="price-box">
                  <span className="old-price">{item.oldPrice}</span>
                  <span className="current-price-blue">{item.price}</span>
                </div>
              ) : (
                <span className="price-text">{item.price}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestDeals;

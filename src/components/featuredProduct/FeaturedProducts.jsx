import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FiArrowRight } from "react-icons/fi";
import item from "../../assets/Image (22).svg";
import phone from "../../assets/Image (23).svg";
import phone2 from "../../assets/Image (24).svg";
import ac from "../../assets/Image (25).svg";
import naush from "../../assets/Image (26).svg";
import drone from "../../assets/Image (27).svg";
import tv from "../../assets/Image (28).svg";
import monitor from "../../assets/Image (29).svg";
import phone3 from "../../assets/Image (30).svg";
import "./FeaturedProducts.css";

const FeaturedProducts = () => {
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

        <button className="promo-shop-btn">
          SHOP NOW <FiArrowRight />
        </button>

        <div className="promo-img-box">
          <img src={item} alt="Promo Items" className="promo-img" />
        </div>
      </div>
      <div className="right-products-box">
        <div className="products-menu-header">
          <h2 className="section-main-title">Featured Products</h2>
          <div className="menu-links-row">
            <a href="#" className="menu-link">
              All Product
            </a>
            <a href="#" className="menu-link">
              Smart Phone
            </a>
            <a href="#" className="menu-link">
              Laptop
            </a>
            <a href="#" className="menu-link">
              Headphone
            </a>
            <a href="#" className="menu-link">
              TV
            </a>
            <a href="#" className="menu-browse-all">
              Browse All Product <FiArrowRight />
            </a>
          </div>
        </div>
        <div className="featured-grid">
          <div className="feat-card border-right border-bottom">
            <div className="feat-img-box">
              <img src={phone} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
              </div>
              <span className="feat-count">(738)</span>
            </div>
            <h4 className="feat-name">
              TOZO T6 True Wireless Earbuds Bluetooth Headphon...
            </h4>
            <span className="feat-price">₹70</span>
          </div>
          <div className="feat-card border-right border-bottom">
            <div className="feat-img-box">
              <img src={phone2} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiOutlineStar />
              </div>
              <span className="feat-count">(536)</span>
            </div>
            <h4 className="feat-name">
              Samsung Electronics Samsung Galaxy S21 5G
            </h4>
            <span className="feat-price">₹2,300</span>
          </div>
          <div className="feat-card border-right border-bottom">
            <div className="feat-img-box">
              <img src={ac} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiOutlineStar />
              </div>
              <span className="feat-count">(423)</span>
            </div>
            <h4 className="feat-name">
              Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/6...
            </h4>
            <span className="feat-price">₹360</span>
          </div>

          <div className="feat-card border-bottom">
            <div className="feat-img-box">
              <img src={naush} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiOutlineStar />
              </div>
              <span className="feat-count">(816)</span>
            </div>
            <h4 className="feat-name">
              Portable Washing Machine, 11lbs capacity Model 18NMF...
            </h4>
            <span className="feat-price">₹80</span>
          </div>
          <div className="feat-card border-right">
            <div className="feat-img-box">
              <img src={drone} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
              </div>
              <span className="feat-count">(647)</span>
            </div>
            <h4 className="feat-name">
              Wired Over-Ear Gaming Headphones with USB
            </h4>
            <span className="feat-price">₹1,500</span>
          </div>

          <div className="feat-card border-right">
            <div className="feat-img-box">
              <img src={tv} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiOutlineStar />
              </div>
              <span className="feat-count">(877)</span>
            </div>
            <h4 className="feat-name">
              Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Ca...
            </h4>
            <div className="feat-price-box">
              <span className="feat-old-price">₹1,600</span>
              <span className="feat-price">₹1,200</span>
            </div>
          </div>
          <div className="feat-card border-right">
            <div className="feat-img-box">
              <img src={monitor} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiOutlineStar />
              </div>
              <span className="feat-count">(426)</span>
            </div>
            <h4 className="feat-name">
              Dell Optiplex 7000x7480 All-in-One Computer Monitor
            </h4>
            <span className="feat-price">₹250</span>
          </div>
          <div className="feat-card">
            <div className="feat-img-box">
              <img src={phone3} alt="" className="feat-img" />
            </div>
            <div className="feat-rating">
              <div className="feat-stars">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiOutlineStar />
              </div>
              <span className="feat-count">(583)</span>
            </div>
            <h4 className="feat-name">
              4K UHD LED Smart TV with Chromecast Built-in
            </h4>
            <span className="feat-price">₹220</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;

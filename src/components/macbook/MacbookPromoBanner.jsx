import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import macbook from "../../assets/Image (32).svg";
import "./MacbookPromoBanner.css";

const MacbookPromoBanner = () => {
  return (
    <div className="mac-banner-container">
      <div className="mac-text-side">
        <span className="mac-badge">SAVE UP TO ₹200.00</span>
        <h1 className="mac-title">Macbook Pro</h1>
        <p className="mac-description">
          Apple M1 Max Chip. 32GB Unified Memory, 1TB SSD Storage
        </p>
        <Link to="/shop" className="mac-shop-btn">
          SHOP NOW <FiArrowRight />
        </Link>
      </div>
      <div className="mac-image-side">
        <img src={macbook} alt="Macbook Pro" className="mac-img" />
      </div>
    </div>
  );
};

export default MacbookPromoBanner;

import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import redmi from "../../assets/Image (31).svg";
import home from "../../assets/image 6.svg";
import "./DualPromoBanners.css";

const DualPromoBanners = () => {
  return (
    <div className="promo-wrapper">
      <div className="promo-item-box bg-light">
        <div className="promo-text-side">
          <span className="p-badge badge-blue-text">INTRODUCING</span>
          <h2 className="p-main-title text-dark">New Apple Homepod Mini</h2>
          <p className="p-sub-desc text-gray">
            Jam-packed with innovation, HomePod mini delivers unexpectedly.
          </p>
          <Link to="/shop" className="p-shop-btn">
            SHOP NOW <FiArrowRight />
          </Link>
        </div>
        <div className="promo-image-side">
          <img src={home} alt="Apple Homepod Mini" className="p-img-large" />
        </div>
      </div>
      <div className="promo-item-box bg-dark">
        <div className="promo-text-side">
          <span className="p-badge badge-yellow-text">INTRODUCING NEW</span>
          <h2 className="p-main-title text-light">
            Xiaomi Mi 11 Ultra 12GB+256GB
          </h2>
          <p className="p-sub-desc text-light-gray">
            *Data provided by internal laboratories. Industry measurment.
          </p>
          <Link to="/shop" className="p-shop-btn">
            SHOP NOW <FiArrowRight />
          </Link>
        </div>
        <div className="promo-image-side">
          <img src={redmi} alt="Xiaomi Mi 11 Ultra" className="p-img-large" />
        </div>
      </div>
    </div>
  );
};

export default DualPromoBanners;

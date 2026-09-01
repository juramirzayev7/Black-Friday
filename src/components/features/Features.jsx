import { FiBox, FiCreditCard, FiHeadphones } from "react-icons/fi";
import { TfiCup } from "react-icons/tfi";
import "./Features.css";

const Features = () => {
  return (
    <div className="feat-wr">
      <div className="feat-item">
        <div className="feat-icon-box">
          <FiBox className="feat-icon" />
        </div>
        <div className="feat-text-box">
          <h4>FASTED DELIVERY</h4>
          <p>Delivery in 24/H</p>
        </div>
      </div>
      <div className="feat-item">
        <div className="feat-icon-box">
          <TfiCup className="feat-icon1" />
        </div>
        <div className="feat-text-box">
          <h4>24 HOURS RETURN</h4>
          <p>100% money-back guarantee</p>
        </div>
      </div>
      <div className="feat-item">
        <div className="feat-icon-box">
          <FiCreditCard className="feat-icon" />
        </div>
        <div className="feat-text-box">
          <h4>SECURE PAYMENT</h4>
          <p>Your money is safe</p>
        </div>
      </div>
      <div className="feat-item">
        <div className="feat-icon-box">
          <FiHeadphones className="feat-icon" />
        </div>
        <div className="feat-text-box">
          <h4>SUPPORT 24/7</h4>
          <p>Live contact/message</p>
        </div>
      </div>
    </div>
  );
};

export default Features;

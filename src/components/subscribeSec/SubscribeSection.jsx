import { FaArrowRightLong } from "react-icons/fa6";
import fr from "../../assets/Frame (1).svg";
import gr from "../../assets/Group.svg";
import "./SubscribeSection.css";

export default function SubscribeSection() {
  return (
    <div className="subscribe-container">
      <h2 className="subscribe-title">Subscribe to our newsletter</h2>
      <p className="subscribe-desc">
        Praesent fringilla erat a lacinia egestas. Donec vehicula tempor libero
        et cursus. Donec non quam urna. Quisque vitae porta ipsum.
      </p>

      <div className="subscribe-form-box">
        <input
          type="email"
          placeholder="Email address"
          className="subscribe-input"
        />
        <button className="subscribe-btn">
          SUBSCRIBE <FaArrowRightLong />
        </button>
      </div>

      <div className="brands-row">
        <span className="brand-google">Google</span>
        <span className="brand-amazon">
          <img src={fr} alt="" />
        </span>
        <span className="brand-philips">PHILIPS</span>
        <span className="brand-toshiba">TOSHIBA</span>
        <span className="brand-samsung">
          {" "}
          <img src={gr} alt="" />
        </span>
      </div>
    </div>
  );
}

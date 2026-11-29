import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";
import fr from "../../assets/Frame (1).svg";
import gr from "../../assets/Group.svg";
import "./SubscribeSection.css";

export default function SubscribeSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="subscribe-container">
      <h2 className="subscribe-title">Subscribe to our newsletter</h2>
      <p className="subscribe-desc">
        Praesent fringilla erat a lacinia egestas. Donec vehicula tempor libero
        et cursus. Donec non quam urna. Quisque vitae porta ipsum.
      </p>

      {subscribed ? (
        <p className="subscribe-success">Thank you for subscribing!</p>
      ) : (
        <form className="subscribe-form-box" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email address"
            className="subscribe-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="subscribe-btn">
            SUBSCRIBE <FaArrowRightLong />
          </button>
        </form>
      )}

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

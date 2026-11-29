import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";
import fr from "../../assets/Frame (1).svg";
import gr from "../../assets/Group.svg";
import { subscribeToNewsletter } from "../../lib/support";
import "./SubscribeSection.css";

export default function SubscribeSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // 'done' | error message
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || busy) return;
    setBusy(true);
    setStatus(null);
    try {
      await subscribeToNewsletter(email);
      setStatus("done");
      setEmail("");
    } catch (err) {
      setStatus(err.message ?? "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="subscribe-container">
      <h2 className="subscribe-title">Subscribe to our newsletter</h2>
      <p className="subscribe-desc">
        Praesent fringilla erat a lacinia egestas. Donec vehicula tempor libero
        et cursus. Donec non quam urna. Quisque vitae porta ipsum.
      </p>

      {status === "done" ? (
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
          <button type="submit" className="subscribe-btn" disabled={busy}>
            {busy ? "PLEASE WAIT" : "SUBSCRIBE"} <FaArrowRightLong />
          </button>
        </form>
      )}

      {status && status !== "done" && (
        <p className="subscribe-error">{status}</p>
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

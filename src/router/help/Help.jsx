import { useState } from "react";
import {
  FiChevronDown,
  FiPhoneCall,
  FiMail,
  FiMapPin,
  FiMessageSquare,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import { ErrorBox, Loader } from "../../components/common/ui";
import { useAuth } from "../../context/auth-context";
import { useAsync } from "../../hooks/useAsync";
import { fetchFaqs, sendSupportMessage } from "../../lib/support";
import "./Help.css";

function Help() {
  const { user } = useAuth();
  const [openIdx, setOpenIdx] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);

  const { data, loading, error: faqError, reload } = useAsync(fetchFaqs, []);
  const faqs = data ?? [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await sendSupportMessage({ userId: user?.id, name, email, message });
      setSent(true);
      setMessage("");
    } catch (err) {
      setError(err.message ?? "Could not send your message.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="help-page">
      <div className="help-header">
        <h1 className="help-title">Customer Help Center</h1>
        <p className="help-subtitle">
          Find answers to common questions or contact our support team
        </p>
      </div>

      <div className="help-layout">
        <div className="help-faq-side">
          <h2 className="help-section-title">Frequently Asked Questions</h2>
          {loading && <Loader label="Loading FAQs..." />}
          {faqError && <ErrorBox error={faqError} onRetry={reload} />}
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div className="faq-item" key={faq.id ?? i}>
                <button
                  className={`faq-question ${openIdx === i ? "active" : ""}`}
                  onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                >
                  {faq.question} <FiChevronDown className="faq-icon" />
                </button>
                {openIdx === i && <div className="faq-answer">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>

        <div className="help-contact-side">
          <h2 className="help-section-title">Contact Support</h2>
          {sent ? (
            <div className="help-success">
              <FiMessageSquare className="help-success-icon" />
              <h3>Message Sent!</h3>
              <p>Thank you {name}! Our support team will contact you shortly.</p>
              <button
                type="button"
                className="help-submit-btn"
                onClick={() => setSent(false)}
              >
                SEND ANOTHER
              </button>
            </div>
          ) : (
            <form className="help-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your name"
                className="help-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Your email"
                className="help-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                placeholder="How can we help you?"
                className="help-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
              {error && <p className="help-error">{error}</p>}
              <button type="submit" className="help-submit-btn" disabled={busy}>
                {busy ? "SENDING..." : "SEND MESSAGE"}
              </button>
              {!user && (
                <p className="help-guest-note">
                  <Link to="/account">Sign in</Link> to keep a history of your
                  support requests.
                </p>
              )}
            </form>
          )}

          <div className="help-contact-info">
            <div className="help-info-item">
              <FiPhoneCall className="help-info-icon" />
              <div>
                <strong>Call us:</strong> (629) 555-0129
              </div>
            </div>
            <div className="help-info-item">
              <FiMail className="help-info-icon" />
              <div>
                <strong>Email:</strong> info@kinbo.com
              </div>
            </div>
            <div className="help-info-item">
              <FiMapPin className="help-info-icon" />
              <div>
                <strong>Address:</strong> 4517 Washington Ave., Manchester, KY
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Help;

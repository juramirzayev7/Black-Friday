import { useState } from "react";
import {
  FiChevronDown,
  FiPhoneCall,
  FiMail,
  FiMapPin,
  FiMessageSquare,
} from "react-icons/fi";
import "./Help.css";

const faqs = [
  {
    q: "How do I place an order?",
    a: "Simply browse our products, add items to your cart and proceed to checkout. You will receive an email confirmation once your order is placed.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept major credit cards, PayPal, and bank transfers. All transactions are securely processed.",
  },
  {
    q: "How long does shipping take?",
    a: "Standard shipping takes 3-7 business days. Express shipping is available for faster delivery within 1-3 business days.",
  },
  {
    q: "Can I return a product?",
    a: "Yes! We offer a 30-day return policy. If you are not satisfied with your purchase, you can return it within 30 days for a full refund.",
  },
  {
    q: "How do I track my order?",
    a: "Once your order ships, you will receive a tracking number via email that you can use to track your package.",
  },
];

function Help() {
  const [openIdx, setOpenIdx] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) setSent(true);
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
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div className="faq-item" key={i}>
                <button
                  className={`faq-question ${openIdx === i ? "active" : ""}`}
                  onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                >
                  {faq.q} <FiChevronDown className="faq-icon" />
                </button>
                {openIdx === i && (
                  <div className="faq-answer">{faq.a}</div>
                )}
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
            </div>
          ) : (
            <form className="help-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your name"
                className="help-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Your email"
                className="help-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <textarea
                placeholder="How can we help you?"
                className="help-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type="submit" className="help-submit-btn">
                SEND MESSAGE
              </button>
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
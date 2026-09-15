import { BiRightArrowAlt } from "react-icons/bi";
import { FaApple, FaGooglePlay, FaPhoneAlt } from "react-icons/fa";
import { GoHorizontalRule } from "react-icons/go";
import { Link } from "react-router-dom";
import logo from "../../assets/Logo (3).svg";

import "./Footer.css";

const topCategories = [
  "Computer & Laptop",
  "SmartPhone",
  "Headphone",
  "Camera & Photo",
  "TV & Homes",
];

function Footer() {
  return (
    <footer className="clicon-footer">
      <div className="footer-container">
        <div className="footer-info-col">
          <div className="footer-logo-wrap">
            <img src={logo} alt="CLICON" className="footer-logo-img" />
          </div>
          <div className="support-label">Customer Supports:</div>
          <div className="support-phone">
            <FaPhoneAlt className="phone-icon" /> (629) 555-0129
          </div>
          <div className="support-address">
            4517 Washington Ave.
            <br />
            Manchester, Kentucky 39495
          </div>
          <div className="support-email">info@kinbo.com</div>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Top Category</h4>
          <ul className="footer-links-list">
            {topCategories.map((cat) => (
              <li key={cat}>
                <Link
                  to={`/products?category=${encodeURIComponent(cat)}`}
                  className="footer-link"
                >
                  {cat}
                </Link>
              </li>
            ))}
            <li className="active-category-item">
              <GoHorizontalRule className="icoo" /> Accessories
            </li>
            <li className="browse-all-btn">
              <Link to="/shop" className="footer-link">
                Browse All Product <BiRightArrowAlt className="arrow-icon" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Quick Links</h4>
          <ul className="footer-links-list">
            <li>
              <Link to="/shop" className="footer-link">
                Shop Product
              </Link>
            </li>
            <li>
              <Link to="/cart" className="footer-link">
                Shoping Cart
              </Link>
            </li>
            <li>
              <Link to="/like" className="footer-link">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/compare" className="footer-link">
                Compare
              </Link>
            </li>
            <li>
              <Link to="/help" className="footer-link">
                Track Order
              </Link>
            </li>
            <li>
              <Link to="/help" className="footer-link">
                Customer Help
              </Link>
            </li>
            <li>
              <Link to="/help" className="footer-link">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-apps-col">
          <h4 className="footer-col-title">Download App</h4>

          <a
            href="https://play.google.com"
            target="_blank"
            rel="noreferrer"
            className="app-download-btn"
          >
            <FaGooglePlay className="app-icon" />
            <div>
              <div className="app-btn-sub">Get it now</div>
              <div className="app-btn-title">Google Play</div>
            </div>
          </a>

          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noreferrer"
            className="app-download-btn"
          >
            <FaApple className="app-icon" />
            <div>
              <div className="app-btn-sub">Get it now</div>
              <div className="app-btn-title">App Store</div>
            </div>
          </a>
        </div>

        <div className="footer-tags-col">
          <h4 className="footer-col-title">Popular Tag</h4>
          <div className="tags-container">
            {[
              "Game",
              "iPhone",
              "TV",
              "Asus Laptops",
              "Macbook",
              "SSD",
              "Graphics Card",
              "Power Bank",
              "Smart TV",
              "Speaker",
              "Tablet",
              "Microwave",
              "Samsung",
            ].map((tag) => (
              <Link
                to={`/products?search=${encodeURIComponent(tag)}`}
                className="footer-tag"
                key={tag}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-copyright">
        Kinbo - eCommerce Template © 2021. Design by Templatecookie
      </div>
    </footer>
  );
}

export default Footer;
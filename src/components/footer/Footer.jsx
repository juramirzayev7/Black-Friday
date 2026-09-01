import { BiRightArrowAlt } from "react-icons/bi";
import { FaApple, FaGooglePlay, FaPhoneAlt } from "react-icons/fa";
import { GoHorizontalRule } from "react-icons/go";
import logo from "../../assets/Logo (3).svg";

import "./Footer.css";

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
            <li>Computer & Laptop</li>
            <li>SmartPhone</li>
            <li>Headphone</li>
            <li className="active-category-item">
              <GoHorizontalRule className="icoo" /> Accessories
            </li>
            <li>Camera & Photo</li>
            <li>TV & Homes</li>
            <li className="browse-all-btn">
              Browse All Product <BiRightArrowAlt className="arrow-icon" />
            </li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Quick Links</h4>
          <ul className="footer-links-list">
            <li>Shop Product</li>
            <li>Shoping Cart</li>
            <li>Wishlist</li>
            <li>Compare</li>
            <li>Track Order</li>
            <li>Customer Help</li>
            <li>About Us</li>
          </ul>
        </div>

        <div className="footer-apps-col">
          <h4 className="footer-col-title">Download App</h4>

          <div className="app-download-btn">
            <FaGooglePlay className="app-icon" />
            <div>
              <div className="app-btn-sub">Get it now</div>
              <div className="app-btn-title">Google Play</div>
            </div>
          </div>

          <div className="app-download-btn">
            <FaApple className="app-icon" />
            <div>
              <div className="app-btn-sub">Get it now</div>
              <div className="app-btn-title">App Store</div>
            </div>
          </div>
        </div>

        <div className="footer-tags-col">
          <h4 className="footer-col-title">Popular Tag</h4>
          <div className="tags-container">
            <span className="footer-tag">Game</span>
            <span className="footer-tag">iPhone</span>
            <span className="footer-tag">TV</span>
            <span className="footer-tag">Asus Laptops</span>
            <span className="footer-tag">Macbook</span>
            <span className="footer-tag">SSD</span>
            <span className="footer-tag">Graphics Card</span>
            <span className="footer-tag">Power Bank</span>
            <span className="footer-tag">Smart TV</span>
            <span className="footer-tag">Speaker</span>
            <span className="footer-tag">Tablet</span>
            <span className="footer-tag">Microwave</span>
            <span className="footer-tag">Samsung</span>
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

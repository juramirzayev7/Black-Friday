import { AiOutlineUser } from "react-icons/ai";
import {
  FaChevronDown,
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaQuestionCircle,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { FiPhoneCall, FiSearch } from "react-icons/fi";
import { GrPowerCycle } from "react-icons/gr";
import { IoHeartOutline } from "react-icons/io5";
import { PiHeadphonesLight, PiShoppingCartSimpleBold } from "react-icons/pi";

import { FaArrowRight } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import navLogo1 from "../../assets/Black.svg";
import navlogo from "../../assets/Logo (3).svg";

import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { useAuth } from "../../context/auth-context";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [language, setLanguage] = useState("Eng");
  const [currency, setCurrency] = useState("USD");

  const { count: cartCount } = useCart();
  const { count: likeCount } = useWishlist();
  const { displayName, isAuthenticated } = useAuth();

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchText.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
      setSearchText("");
    }
  };

  return (
    <div className="navbar">
      <div className="nav-wr">
        <div className="nav-left">
          <Link to={"/"}>
            <img src={navLogo1} alt="" />
            <span className="friday-text">Friday</span>
          </Link>
        </div>
        <div className="divcha">
          {" "}
          <span className="offer-text">
            Up to <strong>59%</strong> OFF
          </span>
        </div>
        <Link to={"/shop"} className="shop-btn">
          SHOP NOW <FaArrowRight className="shop-icon" />
        </Link>
      </div>
      <div className="info-bar">
        <div className="welcome">Welcome to Clicon online eCommerce store.</div>
        <div className="right-section">
          <span className="follow">Follow us:</span>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social">
              <FaTwitter />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="social">
              <FaPinterest />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social">
              <FaYoutube />
            </a>
          </div>
          <select
            className="selector"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>Eng</option>
            <option>Esp</option>
            <option>Fra</option>
            <option>Deu</option>
          </select>
          <select
            className="selector"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option>USD</option>
            <option>EUR</option>
            <option>INR</option>
          </select>
        </div>
      </div>
      <div className="nav-main">
        <div className="logo">
          <div className="logo-circle">
            <img src={navlogo} alt="" />
          </div>
        </div>
        <div className="search-wrap">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search for anything..."
            className="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
        <div className="icons">
          <button className="cart-btn icon-with-badge">
            <Link to={"/cart"}>
              <PiShoppingCartSimpleBold />
            </Link>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
          <button className="icon-btn icon-with-badge">
            <Link to={"/like"}>
              <IoHeartOutline />
            </Link>
            {likeCount > 0 && <span className="badge">{likeCount}</span>}
          </button>
          <button className="icon-btn">
            <Link to={isAuthenticated ? "/orders" : "/account"} title={displayName}>
              <AiOutlineUser />
            </Link>
          </button>
        </div>
      </div>
      <nav className="nav-menu">
        <ul className="nav-list">
          <li className="nav-item">
            <Link to={"/category"} className="nav-link">
              <span>All Category</span>
              <FaChevronDown className="dropdown-icon" />
            </Link>
          </li>
          <li className="nav-item">
            <Link to={"/products"} className="nav-link">
              <span>All Product</span>
              <FaChevronDown className="dropdown-icon" />
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/compare" className="nav-link">
              <GrPowerCycle className="nav-icon" />
              <span>Compare</span>
            </Link>
          </li>
          {isAuthenticated && (
            <li className="nav-item">
              <Link to="/orders" className="nav-link">
                <PiShoppingCartSimpleBold className="nav-icon" />
                <span>My Orders</span>
              </Link>
            </li>
          )}
          <li className="nav-item">
            <Link to={"/help"} className="nav-link">
              <PiHeadphonesLight className="nav-icon" />
              <span>Customer Support</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to={"/help"} className="nav-link">
              <FaQuestionCircle className="nav-icon" />
              <span>Need Help</span>
            </Link>
          </li>
        </ul>
        <div className="phone-section">
          <FiPhoneCall className="phone-icon" />
          <span className="phone-number">+1-202-555-0104</span>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;

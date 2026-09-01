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
import { FiPhoneCall } from "react-icons/fi";
import { GrPowerCycle } from "react-icons/gr";
import { IoHeartOutline } from "react-icons/io5";
import { PiHeadphonesLight, PiShoppingCartSimpleBold } from "react-icons/pi";

import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import navLogo1 from "../../assets/Black.svg";
import navlogo from "../../assets/Logo (3).svg";

import "./Navbar.css";

function Navbar() {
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
        <button className="shop-btn">
          SHOP NOW <FaArrowRight className="shop-icon" />
        </button>
      </div>
      <div className="info-bar">
        <div className="welcome">Welcome to Clicon online eCommerce store.</div>
        <div className="right-section">
          <span className="follow">Follow us:</span>
          <div className="social-icons">
            <a href="#" className="social">
              <FaFacebook />
            </a>
            <a href="#" className="social">
              <FaTwitter />
            </a>
            <a href="#" className="social">
              <FaPinterest />
            </a>
            <a href="#" className="social">
              <FaInstagram />
            </a>
            <a href="#" className="social">
              <FaYoutube />
            </a>
          </div>
          <select className="selector">
            <option>Eng</option>
          </select>
          <select className="selector">
            <option>USD</option>
          </select>
        </div>
      </div>
      <div className="nav-main">
        <div className="logo">
          <div className="logo-circle">
            <img src={navlogo} alt="" />
          </div>
        </div>
        <input
          type="text"
          placeholder="Search for anything..."
          className="search"
        />
        <div className="icons">
          <button className="cart-btn">
            <Link to={"/cart"}>
              <PiShoppingCartSimpleBold />
            </Link>
          </button>
          <button className="icon-btn">
            <Link to={"/like"}>
              <IoHeartOutline />
            </Link>
          </button>
          <button className="icon-btn">
            <AiOutlineUser />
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
            <a href="#" className="nav-link">
              <GrPowerCycle className="nav-icon" />
              <span>Compare</span>
            </a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link">
              <PiHeadphonesLight className="nav-icon" />
              <span>Customer Support</span>
            </a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link">
              <FaQuestionCircle className="nav-icon" />
              <span>Need Help</span>
            </a>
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

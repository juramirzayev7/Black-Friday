import { AiFillStar } from "react-icons/ai";
import { FaTag } from "react-icons/fa6";
import {
  FiCheckCircle,
  FiFileText,
  FiHeart,
  FiMessageSquare,
  FiShoppingCart,
  FiTruck,
} from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { allProducts } from "../../mock";
import ProductCatalog from "../product/ProductGrid";
import "./ProductDetail.css";

const tabsList = ["DESCRIPTION", "ADDITIONAL INFORMATION", "SPECIFICATION", "REVIEW"];

function ProductDetail({ addLike, addToCart }) {
  const { id } = useParams();
  const product = allProducts.find((item) => item.id === parseInt(id));

  const [activeTab, setActiveTab] = useState(0);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(0);
  const [memory, setMemory] = useState(0);
  const [storage, setStorage] = useState(0);

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>Product not found</h1>
        <p>The product you are looking for does not exist.</p>
        <Link to="/shop" className="not-found-btn">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-section">
      <div className="detail-container">
        <div className="detail-image-wrapper">
          <div className="main-image-box">
            <img
              src={product.image}
              alt={product.name}
              className="main-image"
            />
          </div>
          <div className="thumbnail-gallery">
            <img
              src={product.image}
              alt="thumb1"
              className="thumb-image active"
            />
            <img src={product.image} alt="thumb2" className="thumb-image" />
            <img src={product.image} alt="thumb3" className="thumb-image" />
            <img src={product.image} alt="thumb4" className="thumb-image" />
          </div>
        </div>
        <div className="detail-info-wrapper">
          <div className="rating-section">
            <div className="stars-group">
              <AiFillStar className="star-icon" />
              <AiFillStar className="star-icon" />
              <AiFillStar className="star-icon" />
              <AiFillStar className="star-icon" />
              <AiFillStar className="star-icon" />
            </div>
            <span className="rating-text">
              4.7 Star Rating (21,671 User feedback)
            </span>
          </div>
          <h1 className="product-title">{product.name}</h1>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Sku:</span>
              <span className="info-value">A264671</span>
            </div>
            <div className="info-item">
              <span className="info-label">Availability:</span>
              <span className="info-value in-stock">In Stock</span>
            </div>
            <div className="info-item">
              <span className="info-label">Brand:</span>
              <span className="info-value">Brand Name</span>
            </div>
            <div className="info-item">
              <span className="info-label">Category:</span>
              <span className="info-value">{product.category || "Electronics"}</span>
            </div>
          </div>
          <div className="price-section">
            <div className="price-main">
              <span className="price-current">{product.price}</span>
              {product.oldPrice && (
                <>
                  <span className="price-old">{product.oldPrice}</span>
                </>
              )}
            </div>
            <p className="price-note">
              or Get it for <span className="installment">Rs 90,0000</span>
            </p>
          </div>

          <div className="options-section">
            <div className="option-group">
              <label className="option-label">Color</label>
              <div className="color-options">
                <button
                  className={`${color === 0 ? "color-btn active" : "color-btn"}`}
                  onClick={() => setColor(0)}
                ></button>
                <button
                  className={`${color === 1 ? "color-btn2 active" : "color-btn2"}`}
                  onClick={() => setColor(1)}
                ></button>
              </div>
            </div>

            <div className="option-group">
              <label className="option-label">Size</label>
              <select
                className="size-select"
                value={size}
                onChange={(e) => setSize(parseInt(e.target.value))}
              >
                <option value={0}>14-inch Liquid Retina XDR display</option>
                <option value={1}>16-inch Liquid Retina XDR display</option>
              </select>
            </div>
          </div>

          <div className="options-section">
            <div className="option-group">
              <label className="option-label">Memory</label>
              <select
                className="size-select"
                value={memory}
                onChange={(e) => setMemory(parseInt(e.target.value))}
              >
                <option value={0}>16GB unified memory</option>
                <option value={1}>32GB unified memory</option>
              </select>
            </div>

            <div className="option-group">
              <label className="option-label">Storage</label>
              <select
                className="size-select"
                value={storage}
                onChange={(e) => setStorage(parseInt(e.target.value))}
              >
                <option value={0}>1TB SSD Storage</option>
                <option value={1}>2TB SSD Storage</option>
              </select>
            </div>
          </div>
          <div className="action-section">
            <div className="quantity-box">
              <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>
                -
              </button>
              <input
                type="text"
                value={String(qty).padStart(2, "0")}
                className="qty-input"
                readOnly
              />
              <button className="qty-btn" onClick={() => setQty(qty + 1)}>
                +
              </button>
            </div>

            <button className="btn-get-deal" onClick={() => addToCart(product)}>
              <span>
                <FaTag />
              </span>{" "}
              GET DEAL ({product.price})
            </button>
            <button className="btn-add-cart" onClick={() => addToCart(product)}>
              <FiShoppingCart /> ADD
            </button>
            <button className="btn-add-cart like-btn" onClick={() => addLike(product)}>
              <FiHeart /> LIKE
            </button>
          </div>
        </div>
      </div>
      <div className="tabs-section">
        <div className="tabs-header">
          {tabsList.map((tab, i) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {i === 0 && <FiFileText />}
              {i === 1 && <FiCheckCircle />}
              {i === 2 && <FiFileText />}
              {i === 3 && <FiMessageSquare />}
              {tab}
            </button>
          ))}
        </div>

        <div className="tabs-content">
          {activeTab === 0 && (
            <div className="tab-pane">
              <div className="description-col">
                <h3>Description</h3>
                <p>
                  THE MOST POWERFUL MACBOOK PRO EVER IS HERE. WITH THE
                  BLAZING-FAST M1 PRO OR M1 MAX CHIP – THE FIRST APPLE SILICON
                  DESIGNED FOR PROS – YOU GET GROUNDBREAKING PERFORMANCE AND
                  AMAZING BATTERY LIFE. ADD TO THAT A STUNNING LIQUID RETINA XDR
                  DISPLAY, THE BEST CAMERA AND AUDIO EVER IN A MAC NOTEBOOK, AND
                  ALL THE PORTS YOU NEED. THE FIRST NOTEBOOK OF ITS KIND, THIS
                  MACBOOK PRO IS A BEAST. M1 PRO TAKES THE EXCEPTIONAL
                  PERFORMANCE OF THE M1 ARCHITECTURE TO A WHOLE NEW LEVEL FOR
                  PRO USERS.
                </p>
                <p>
                  EVEN THE MOST AMBITIOUS PROJECTS ARE EASILY HANDLED WITH UP
                  TO 10 CPU CORES, UP TO 16 GPU CORES, A 16-CORE NEURAL ENGINE,
                  AND DEDICATED ENCODE AND DECODE MEDIA ENGINES THAT SUPPORT
                  H.264, HEVC, AND PRORES CODECS.
                </p>
              </div>
              <div className="feature-col">
                <h3>Feature</h3>
                <ul className="feature-list">
                  <li>
                    <FiCheckCircle /> Free 1 Year Warranty
                  </li>
                  <li>
                    <FiTruck /> Free Shipping & Fasted Delivery
                  </li>
                  <li>
                    <FiCheckCircle /> 100% Money-back guarantee
                  </li>
                  <li>
                    <FiMessageSquare /> 24/7 Customer support
                  </li>
                  <li>
                    <FiCheckCircle /> Secure payment method
                  </li>
                </ul>
              </div>
              <div className="shipping-col">
                <h3>Shipping Information</h3>
                <ul className="shipping-list">
                  <li>
                    <strong>Courier:</strong> 2 - 4 days, free shipping
                  </li>
                  <li>
                    <strong>Local Shipping:</strong> up to one week, ₹19.00
                  </li>
                  <li>
                    <strong>UPS Ground Shipping:</strong> 4 - 6 days, ₹29.00
                  </li>
                  <li>
                    <strong>Unishop Global Export:</strong> 3 - 4 days, ₹39.00
                  </li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 1 && (
            <div className="tab-pane">
              <div className="description-col">
                <h3>Additional Information</h3>
                <p>
                  Product Id: {product.id}
                  <br />
                  Category: {product.category || "Electronics Devices"}
                  <br />
                  Warranty: 1 Year Manufacturer Warranty
                  <br />
                  Country of Origin: USA
                </p>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div className="tab-pane">
              <div className="description-col">
                <h3>Specification</h3>
                <p>
                  Material: Aluminium Alloy
                  <br />
                  Color Options: Available in multiple colors
                  <br />
                  Connectivity: Bluetooth 5.0 / Wi-Fi 6
                  <br />
                  Battery: Up to 20 hours usage
                  <br />
                  Weight: 1.4 kg
                </p>
              </div>
            </div>
          )}
          {activeTab === 3 && (
            <div className="tab-pane">
              <div className="description-col">
                <h3>Customer Reviews</h3>
                <p>★★★★★ Excellent product! Great quality and fast shipping.</p>
                <p>★★★★☆ Very good value for money. Recommended.</p>
                <p>★★★★★ The best purchase I have made this year!</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <ProductCatalog addLike={addLike} addToCart={addToCart} />
    </div>
  );
}

export default ProductDetail;
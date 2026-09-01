import ph3 from "../../assets/Image (10).svg";
import gm from "../../assets/Image (11).svg";
import phone from "../../assets/Image (12).svg";
import key from "../../assets/Image (19).svg";
import tv from "../../assets/Image (21).svg";
import phone2 from "../../assets/Image (23).svg";
import web from "../../assets/Image (33).svg";
import cam from "../../assets/Image (34).svg";
import sp from "../../assets/Image (35).svg";
import pr from "../../assets/Image (36).svg";
import ps5 from "../../assets/Image (8).svg";
import drone from "../../assets/Image (9).svg";
import "./ProductListsGrid.css";

const ProductListsGrid = () => {
  return (
    <div className="lists-section-container">
      <div className="list-column column-margin-right">
        <h3 className="column-title">FLASH SALE TODAY</h3>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={web} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={phone} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Simple Mobile 4G LTE Prepaid Smartphone
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card">
          <div className="list-img-box">
            <img src={key} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              4K UHD LED Smart TV with Chromecast Built-in
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>
      </div>
      <div className="list-column column-margin-right">
        <h3 className="column-title">BEST SELLERS</h3>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={ps5} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Samsung Electronics Samsung Galaxy S21 5G
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={cam} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Simple Mobile 5G LTE Galexy 12 Mini 512GB Gaming Phone
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card">
          <div className="list-img-box">
            <img src={phone2} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Sony DSCHX8 High Zoom Point & Shoot Camera
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>
      </div>
      <div className="list-column column-margin-right">
        <h3 className="column-title">TOP RATED</h3>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={tv} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Portable Wshing Machine, 11lbs capacity Model 18NMF...
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={drone} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Sony DSCHX8 High Zoom Point & Shoot Camera
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card">
          <div className="list-img-box">
            <img src={sp} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Dell Optiplex 7000x7480 All-in-One Computer Monitor
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>
      </div>
      <div className="list-column">
        <h3 className="column-title">NEW ARRIVAL</h3>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={ph3} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              TOZO T6 True Wireless Earbuds Bluetooth Headpho...
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card card-margin-bottom">
          <div className="list-img-box">
            <img src={pr} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              JBL FLIP 4 - Waterproof Portable Bluetooth Speaker...
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>

        <div className="list-item-card">
          <div className="list-img-box">
            <img src={gm} alt="" className="list-prod-img" />
          </div>
          <div className="list-text-box">
            <h4 className="list-prod-name">
              Wyze Cam Pan v2 1080p Pan/Tilt/Zoom Wi-Fi Indoor Smar...
            </h4>
            <span className="list-prod-price">₹1,500</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListsGrid;

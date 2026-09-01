import komp1 from "../../assets/Image (16).svg";
import phone from "../../assets/Image (17).svg";
import naushnik from "../../assets/Image (18).svg";
import accer from "../../assets/Image (19).svg";
import camera from "../../assets/Image (20).svg";
import tv from "../../assets/Image (21).svg";
import "./ShopWithCategories.css";

const ShopWithCategories = () => {
  return (
    <div className="cats-section">
      <h2 className="cats-title">Shop with Categorys</h2>
      <div className="cats-wrapper">
        <div className="cat-card">
          <div className="cat-image-box">
            <img src={komp1} alt="Computer & Laptop" className="cat-img" />
          </div>
          <p className="cat-name">Computer & Laptop</p>
        </div>
        <div className="cat-card">
          <div className="cat-image-box">
            <img src={phone} alt="SmartPhone" className="cat-img" />
          </div>
          <p className="cat-name">SmartPhone</p>
        </div>
        <div className="cat-card">
          <div className="cat-image-box">
            <img src={naushnik} alt="Headphones" className="cat-img" />
          </div>
          <p className="cat-name">Headphones</p>
        </div>
        <div className="cat-card">
          <div className="cat-image-box">
            <img src={accer} alt="Accessories" className="cat-img" />
          </div>
          <p className="cat-name">Accessories</p>
        </div>
        <div className="cat-card">
          <div className="cat-image-box">
            <img src={camera} alt="Camera & Photo" className="cat-img" />
          </div>
          <p className="cat-name">Camera & Photo</p>
        </div>
        <div className="cat-card">
          <div className="cat-image-box">
            <img src={tv} alt="TV & Homes" className="cat-img" />
          </div>
          <p className="cat-name">TV & Homes</p>
        </div>
      </div>
    </div>
  );
};

export default ShopWithCategories;

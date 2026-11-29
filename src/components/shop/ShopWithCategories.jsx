import { Link } from "react-router-dom";
import komp1 from "../../assets/Image (16).svg";
import phone from "../../assets/Image (17).svg";
import naushnik from "../../assets/Image (18).svg";
import accer from "../../assets/Image (19).svg";
import camera from "../../assets/Image (20).svg";
import tv from "../../assets/Image (21).svg";
import "./ShopWithCategories.css";

const categories = [
  { name: "Computer & Laptop", image: komp1 },
  { name: "SmartPhone", image: phone },
  { name: "Headphones", image: naushnik },
  { name: "Accessories", image: accer },
  { name: "Camera & Photo", image: camera },
  { name: "TV & Homes", image: tv },
];

const ShopWithCategories = () => {
  return (
    <div className="cats-section">
      <h2 className="cats-title">Shop with Categorys</h2>
      <div className="cats-wrapper">
        {categories.map((cat) => (
          <Link
            to={`/products?category=${encodeURIComponent(cat.name)}`}
            className="cat-card"
            key={cat.name}
          >
            <div className="cat-image-box">
              <img src={cat.image} alt={cat.name} className="cat-img" />
            </div>
            <p className="cat-name">{cat.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShopWithCategories;

import { FiEye, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { productListData } from "../../mock";
import "./ProductListsGrid.css";

const ProductListsGrid = ({ addLike, addToCart }) => {
  const columns = ["FLASH SALE TODAY", "BEST SELLERS", "TOP RATED", "NEW ARRIVAL"];

  return (
    <div className="lists-section-container">
      {columns.map((col, colIdx) => (
        <div
          key={col}
          className={`list-column ${colIdx < 3 ? "column-margin-right" : ""}`}
        >
          <h3 className="column-title">{col}</h3>
          {productListData
            .filter((p) => p.category === col)
            .map((product, i) => (
              <div
                key={product.id}
                className={`list-item-card ${i < 2 ? "card-margin-bottom" : ""}`}
              >
                <div className="list-img-box">
                  <img src={product.image} alt="" className="list-prod-img" />
                  <div className="list-item-overlay">
                    <button
                      className="list-overlay-btn"
                      onClick={() => addLike(product)}
                      title="Add to Wishlist"
                    >
                      <FiHeart />
                    </button>
                    <button
                      className="list-overlay-btn"
                      onClick={() => addToCart(product)}
                      title="Add to Cart"
                    >
                      <FiShoppingCart />
                    </button>
                    <Link to={`/product/${product.id}`} className="list-overlay-btn">
                      <FiEye />
                    </Link>
                  </div>
                </div>
                <div className="list-text-box">
                  <Link to={`/product/${product.id}`} className="list-prod-link">
                    <h4 className="list-prod-name">{product.name}</h4>
                  </Link>
                  <span className="list-prod-price">{product.price}</span>
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default ProductListsGrid;
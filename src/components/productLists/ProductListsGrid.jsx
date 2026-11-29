import { FiEye, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";

import { ErrorBox, Loader } from "../common/ui";
import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { useAsync } from "../../hooks/useAsync";
import { fetchHomeProductLists } from "../../lib/products";
import { formatPriceShort } from "../../lib/supabase";
import "./ProductListsGrid.css";

const ProductListsGrid = () => {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { data, loading, error, reload } = useAsync(fetchHomeProductLists, []);

  if (loading) return <Loader label="Loading product lists..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  const lists = data ?? [];

  return (
    <div className="lists-section-container">
      {lists.map((list, colIdx) => (
        <div
          key={list.id}
          className={`list-column ${colIdx < 3 ? "column-margin-right" : ""}`}
        >
          <h3 className="column-title">{list.title}</h3>
          {list.products.length === 0 && (
            <p className="shop-catalog-empty">Coming soon.</p>
          )}
          {list.products.map((product, i) => (
            <div
              key={product.id}
              className={`list-item-card ${i < 2 ? "card-margin-bottom" : ""}`}
            >
              <div className="list-img-box">
                <img
                  src={product.image}
                  alt={product.name}
                  className="list-prod-img"
                />
                <div className="list-item-overlay">
                  <button
                    className="list-overlay-btn"
                    onClick={() => toggle(product)}
                    title="Add to Wishlist"
                  >
                    <FiHeart />
                  </button>
                  <button
                    className="list-overlay-btn"
                    onClick={() => addItem(product)}
                    title="Add to Cart"
                  >
                    <FiShoppingCart />
                  </button>
                  <Link
                    to={`/product/${product.id}`}
                    className="list-overlay-btn"
                    title="Quick view"
                  >
                    <FiEye />
                  </Link>
                </div>
              </div>
              <div className="list-text-box">
                <Link to={`/product/${product.id}`} className="list-prod-link">
                  <h4 className="list-prod-name">{product.name}</h4>
                </Link>
                <span className="list-prod-price">
                  {formatPriceShort(product.price)}
                </span>
                {has(product) && <span className="visually-hidden">In wishlist</span>}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ProductListsGrid;

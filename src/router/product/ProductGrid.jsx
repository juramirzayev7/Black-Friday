import { Link, useSearchParams } from "react-router-dom";
import { FiHeart, FiShoppingCart } from "react-icons/fi";

import { ErrorBox, Loader, Stars } from "../../components/common/ui";
import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { useAsync } from "../../hooks/useAsync";
import { fetchProducts } from "../../lib/products";
import { formatPriceShort } from "../../lib/supabase";
import "./ProductGrid.css";

const SORTS = [
  { value: "new", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

function ProductCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "new";

  const { data, loading, error, reload } = useAsync(
    () => fetchProducts({ search, category, sort }),
    [search, category, sort],
  );

  const products = data ?? [];
  const isFiltering = Boolean(search || category);

  const setSort = (value) => {
    const next = new URLSearchParams(searchParams);
    next.set("sort", value);
    setSearchParams(next);
  };

  return (
    <div className="shop-catalog-section">
      <div className="shop-catalog-heading">
        <div>
          <h2>
            {category ||
              (search ? `Search results for "${search}"` : "All Products")}
          </h2>
          {!loading && !error && (
            <p className="shop-catalog-count-inline">
              {products.length} product{products.length === 1 ? "" : "s"} found
            </p>
          )}
        </div>
        <div className="shop-catalog-toolbar">
          <label className="shop-sort-label" htmlFor="sort">
            Sort by
          </label>
          <select
            id="sort"
            className="shop-sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {SORTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && <Loader label="Loading products..." />}
      {error && <ErrorBox error={error} onRetry={reload} />}

      {!loading && !error && products.length === 0 && (
        <p className="shop-catalog-empty">
          No products found.{" "}
          <Link to="/products" className="shop-catalog-empty-link">
            Browse all products
          </Link>
        </p>
      )}

      <div className="shop-catalog-layout">
        {products.map((item) => (
          <div key={item.id} className="shop-catalog-item">
            <div className="shop-catalog-media">
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="shop-catalog-pic"
                />
              </Link>
              {item.stock === 0 && (
                <span className="shop-catalog-stock">Out of stock</span>
              )}
            </div>
            <div className="shop-catalog-details">
              <h3 className="shop-catalog-name">
                <Link to={`/product/${item.id}`}>{item.name}</Link>
              </h3>
              <div className="shop-catalog-review">
                <Stars value={item.rating} className="shop-catalog-stars" />
                <span className="shop-catalog-count">
                  {Number(item.rating).toFixed(1)} ({item.reviewCount} ratings)
                </span>
              </div>
              <div className="shop-catalog-price-row">
                {item.oldPrice && (
                  <span className="shop-catalog-old-price">
                    {formatPriceShort(item.oldPrice)}
                  </span>
                )}
                <span className="shop-catalog-price">
                  {formatPriceShort(item.price)}
                </span>
              </div>
              <div className="shop-catalog-actions">
                <button
                  className={`shop-catalog-like-btn ${has(item) ? "active" : ""}`}
                  onClick={() => toggle(item)}
                >
                  <FiHeart /> {has(item) ? "Liked" : "Like"}
                </button>
                <button
                  className="shop-catalog-action-btn"
                  onClick={() => addItem(item)}
                  disabled={item.stock === 0}
                >
                  <FiShoppingCart /> BUY NOW - {formatPriceShort(item.price)}
                </button>
              </div>
              {!isFiltering && item.category && (
                <Link
                  to={`/products?category=${encodeURIComponent(item.categorySlug)}`}
                  className="shop-catalog-cat-link"
                >
                  {item.category}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCatalog;

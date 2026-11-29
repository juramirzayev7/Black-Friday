import { Link } from "react-router-dom";

import { ErrorBox, Loader } from "../../components/common/ui";
import { useAsync } from "../../hooks/useAsync";
import { fetchCategoriesWithCounts } from "../../lib/products";
import "./Categories.css";

function Categories() {
  const { data, loading, error, reload } = useAsync(
    fetchCategoriesWithCounts,
    [],
  );

  const categories = (data ?? []).filter((c) => c.image);

  return (
    <div className="categories-wrapper">
      <h1 className="categories-title">All Categories</h1>
      {loading && <Loader label="Loading categories..." />}
      {error && <ErrorBox error={error} onRetry={reload} />}
      <div className="categories-grid">
        {categories.map((category) => (
          <Link
            to={`/products?category=${encodeURIComponent(category.slug)}`}
            className="category-card"
            key={category.slug}
          >
            <div className="category-image-box">
              <img
                src={category.image}
                alt={category.name}
                className="category-img"
              />
            </div>
            <span className="category-title">{category.name}</span>
            <span className="category-count">{category.count} items</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;

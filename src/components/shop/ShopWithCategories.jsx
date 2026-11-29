import { Link } from "react-router-dom";

import { ErrorBox, Loader } from "../common/ui";
import { useAsync } from "../../hooks/useAsync";
import { fetchCategoriesWithCounts } from "../../lib/products";
import "./ShopWithCategories.css";

const LIMIT = 6;

const ShopWithCategories = () => {
  const { data, loading, error, reload } = useAsync(
    () => fetchCategoriesWithCounts(),
    [],
  );

  const categories = (data ?? []).filter((c) => c.image).slice(0, LIMIT);

  if (loading) return <Loader label="Loading categories..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  return (
    <div className="cats-section">
      <h2 className="cats-title">Shop with Categorys</h2>
      <div className="cats-wrapper">
        {categories.map((cat) => (
          <Link
            to={`/products?category=${encodeURIComponent(cat.slug)}`}
            className="cat-card"
            key={cat.slug}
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

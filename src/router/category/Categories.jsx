import { Link } from "react-router-dom";
import { categoriesData } from "../../mock";
import "./Categories.css";

function Categories() {
  return (
    <div className="categories-wrapper">
      <h1 className="categories-title">All Categories</h1>
      <div className="categories-grid">
        {categoriesData.map((category) => (
          <Link
            to={`/products?category=${encodeURIComponent(category.name)}`}
            className="category-card"
            key={category.id}
          >
            <div className="category-image-box">
              <img
                src={category.image}
                alt={category.name}
                className="category-img"
              />
            </div>
            <span className="category-title">{category.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;
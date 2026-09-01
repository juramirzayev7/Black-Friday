import { categoriesData } from "../../mock";
import "./Categories.css";

function Categories() {
  return (
    <div className="categories-wrapper">
      <div className="categories-grid">
        {categoriesData.map((category) => (
          <div className="category-card" key={category.id}>
            <div className="category-image-box">
              <img
                src={category.image}
                alt={category.name}
                className="category-img"
              />
            </div>
            <span className="category-title">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;


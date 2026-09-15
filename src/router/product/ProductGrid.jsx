import { Link, useSearchParams } from "react-router-dom";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { allProducts } from "../../mock";
import boot from "../../assets/boot.png";
import img1 from "../../assets/image 94.svg";
import img4 from "../../assets/image 95.svg";
import img3 from "../../assets/image 97.svg";
import img5 from "../../assets/image 98.svg";
import img2 from "../../assets/image 99.svg";
import "./ProductGrid.css";

const productItems = [
  { id: 101, name: "ZARA Suit Blazer Midnight Black Cotton", image: img1, price: "₹125", category: "Fashion" },
  { id: 102, name: "ZARA Black SunGlasses Anti Dust Resistant", image: img2, price: "₹125", category: "Accessories" },
  { id: 103, name: "Black Boots with Glossy Finishing Travel", image: boot, price: "₹125", category: "Fashion" },
  { id: 104, name: "ZARA Suit Blazer Midnight Black Cotton", image: img3, price: "₹125", category: "Fashion" },
  { id: 105, name: "ZARA Black SunGlasses Anti Dust Resistant", image: img4, price: "₹125", category: "Accessories" },
  { id: 106, name: "Black Boots with Glossy Finishing Travel", image: img5, price: "₹125", category: "Fashion" },
  { id: 107, name: "ZARA Suit Blazer Midnight Black Cotton", image: img1, price: "₹125", category: "Fashion" },
  { id: 108, name: "ZARA Black SunGlasses Anti Dust Resistant", image: img2, price: "₹125", category: "Accessories" },
  { id: 109, name: "Black Boots with Glossy Finishing Travel", image: boot, price: "₹125", category: "Fashion" },
  { id: 110, name: "ZARA Suit Blazer Midnight Black Cotton", image: img3, price: "₹125", category: "Fashion" },
  { id: 111, name: "ZARA Black SunGlasses Anti Dust Resistant", image: img4, price: "₹125", category: "Accessories" },
  { id: 112, name: "Black Boots with Glossy Finishing Travel", image: img5, price: "₹125", category: "Fashion" },
];

function ProductCatalog({ addLike, addToCart }) {
  const [searchParams] = useSearchParams();
  const search = (searchParams.get("search") || "").toLowerCase();
  const category = searchParams.get("category") || "";
  const isFiltering = Boolean(search || category);

  const source = isFiltering ? allProducts : productItems;

  const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, "");

  const filtered = source.filter((item) => {
    const matchesSearch =
      !search || item.name.toLowerCase().includes(search);
    const catKey = normalize(item.category || "");
    const categoryKey = normalize(category);
    const matchesCategory =
      !category ||
      catKey === categoryKey ||
      catKey.includes(categoryKey) ||
      categoryKey.includes(catKey);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="shop-catalog-section">
      <div className="shop-catalog-heading">
        <h2>{category || (search ? `Search results for "${search}"` : "All Products")}</h2>
        {filtered.length === 0 && (
          <p className="shop-catalog-empty">
            No products found.{" "}
            <Link to="/products" className="shop-catalog-empty-link">
              Browse all products
            </Link>
          </p>
        )}
      </div>
      <div className="shop-catalog-layout">
        {filtered.map((item) => (
          <div key={item.id} className="shop-catalog-item">
            <div className="shop-catalog-media">
              <img
                src={item.image}
                alt={item.name}
                className="shop-catalog-pic"
              />
            </div>
            <div className="shop-catalog-details">
              <h3 className="shop-catalog-name">{item.name}</h3>
              <div className="shop-catalog-review">
                <span className="shop-catalog-stars">★★★★★</span>
                <span className="shop-catalog-count">4.7 (21,671 Ratings)</span>
              </div>
              <div className="shop-catalog-actions">
                {addLike && (
                  <button className="shop-catalog-like-btn" onClick={() => addLike(item)}>
                    <FiHeart /> Like
                  </button>
                )}
                <button
                  className="shop-catalog-action-btn"
                  onClick={() => addToCart && addToCart(item)}
                >
                  <FiShoppingCart /> BUY NOW - {item.price}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCatalog;
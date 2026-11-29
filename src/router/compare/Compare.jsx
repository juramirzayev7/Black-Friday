import { FiShoppingCart, FiX } from "react-icons/fi";
import { useState } from "react";
import { allProducts } from "../../mock";
import "./Compare.css";

function Compare({ addToCart }) {
  const [selected, setSelected] = useState(1);

  const productA = allProducts.find((p) => p.id === selected) || allProducts[0];
  const productB =
    allProducts.find((p) => p.id !== productA.id && p.category === productA.category) ||
    allProducts[1] ||
    productA;

  const attrs = [
    { label: "Price", valueA: productA.price, valueB: productB.price },
    {
      label: "Product",
      valueA: productA.name,
      valueB: productB.name,
    },
  ];

  return (
    <div className="compare-page">
      <div className="compare-header">
        <h1 className="compare-title">Compare Products</h1>
        <p className="compare-subtitle">Select products to compare</p>
      </div>

      <div className="compare-select-row">
        <span className="compare-select-label">Compare:</span>
        <select
          className="compare-select"
          value={selected}
          onChange={(e) => setSelected(parseInt(e.target.value))}
        >
          {allProducts.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name.slice(0, 40)}
            </option>
          ))}
        </select>
        <span className="compare-vs-label">VS</span>
        <select className="compare-select">
          {allProducts
            .filter((p) => p.id !== selected)
            .slice(0, 8)
            .map((p) => (
              <option key={`b${p.id}`} value={p.id}>
                {p.name.slice(0, 40)}
              </option>
            ))}
        </select>
      </div>

      <div className="compare-grid">
        {[productA, productB].map((p, idx) => (
          <div className="compare-card" key={idx}>
            <div className="compare-image-box">
              <img src={p.image} alt={p.name} className="compare-image" />
              {idx === 1 && (
                <button className="compare-remove-btn" title="Remove">
                  <FiX />
                </button>
              )}
            </div>
            <h3 className="compare-product-name">{p.name}</h3>
            <span className="compare-price">{p.price}</span>
            <button className="compare-cart-btn" onClick={() => addToCart(p)}>
              <FiShoppingCart /> ADD TO CART
            </button>
          </div>
        ))}
      </div>

      <div className="compare-table">
        <h3 className="compare-table-title">Specification Comparison</h3>
        <table className="compare-spec-table">
          <tbody>
            {attrs.map((attr, i) => (
              <tr key={i}>
                <td className="spec-label">{attr.label}</td>
                <td>{attr.valueA}</td>
                <td>{attr.valueB}</td>
              </tr>
            ))}
            <tr>
              <td className="spec-label">Old Price</td>
              <td>{productA.oldPrice || "-"}</td>
              <td>{productB.oldPrice || "-"}</td>
            </tr>
            <tr>
              <td className="spec-label">Category</td>
              <td>{productA.category || "-"}</td>
              <td>{productB.category || "-"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Compare;
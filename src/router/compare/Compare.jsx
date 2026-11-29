import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";

import { EmptyBox, ErrorBox, Loader } from "../../components/common/ui";
import { useCart } from "../../context/cart-context";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { fetchProducts } from "../../lib/products";
import { LOCAL_KEYS, readLocal, writeLocal } from "../../lib/storage";
import { formatPrice } from "../../lib/supabase";
import "./Compare.css";

function Compare() {
  const { addItem } = useCart();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  usePageTitle("Compare products");

  const { data, loading, error, reload } = useAsync(
    () => fetchProducts({ sort: "new" }),
    [],
  );

  const products = useMemo(() => data ?? [], [data]);

  // The pair lives in the URL first (so it can be shared and survives a
  // refresh) and in localStorage as a fallback. It used to be component state,
  // which lost the selection on every navigation.
  const stored = readLocal(LOCAL_KEYS.compare, {});
  const a = Number(params.get("a") ?? stored.a) || null;
  const b = Number(params.get("b") ?? stored.b) || null;

  useEffect(() => {
    const next = { a: a ?? undefined, b: b ?? undefined };
    if (!next.a && !next.b) return;
    writeLocal(LOCAL_KEYS.compare, { a: a ?? undefined, b: b ?? undefined });
  }, [a, b]);

  const productA = products.find((p) => p.id === a) ?? null;
  const productB = products.find((p) => p.id === b && p.id !== a) ?? null;

  const select = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, String(value));
    else next.delete(key);
    setParams(next, { replace: true });
  };

  if (loading) return <Loader label="Loading products..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  if (!products.length) {
    return (
      <div className="compare-page">
        <EmptyBox title="There are no products to compare yet." />
      </div>
    );
  }

  if (!productA || !productB) {
    return (
      <div className="compare-page">
        <div className="compare-header">
          <h1 className="compare-title">Compare Products</h1>
          <p className="compare-subtitle">Pick two products to see them side by side</p>
        </div>
        <EmptyBox title="Choose two products to compare.">
          <div className="compare-select-row">
            <label className="compare-select-label" htmlFor="compare-a">
              First
            </label>
            <select
              id="compare-a"
              className="compare-select"
              value={productA?.id ?? ""}
              onChange={(e) => select("a", e.target.value)}
            >
              <option value="">Select a product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name.slice(0, 40)}
                </option>
              ))}
            </select>

            <span className="compare-vs-label">VS</span>

            <label className="compare-select-label" htmlFor="compare-b">
              Second
            </label>
            <select
              id="compare-b"
              className="compare-select"
              value={productB?.id ?? ""}
              onChange={(e) => select("b", e.target.value)}
            >
              <option value="">Select a product</option>
              {products
                .filter((p) => p.id !== productA?.id)
                .map((p) => (
                  <option key={`b${p.id}`} value={p.id}>
                    {p.name.slice(0, 40)}
                  </option>
                ))}
            </select>
          </div>
        </EmptyBox>
      </div>
    );
  }

  const rows = [
    { label: "Price", a: formatPrice(productA.price), b: formatPrice(productB.price) },
    {
      label: "Old Price",
      a: productA.oldPrice ? formatPrice(productA.oldPrice) : "-",
      b: productB.oldPrice ? formatPrice(productB.oldPrice) : "-",
    },
    { label: "Product", a: productA.name, b: productB.name },
    { label: "Brand", a: productA.brand || "-", b: productB.brand || "-" },
    { label: "Category", a: productA.category || "-", b: productB.category || "-" },
    { label: "Sku", a: productA.sku || "-", b: productB.sku || "-" },
    {
      label: "Rating",
      a: `${Number(productA.rating).toFixed(1)} / 5`,
      b: `${Number(productB.rating).toFixed(1)} / 5`,
    },
    { label: "Reviews", a: String(productA.reviewCount), b: String(productB.reviewCount) },
    { label: "Stock", a: String(productA.stock), b: String(productB.stock) },
  ];

  const add = async (product) => {
    try {
      await addItem(product);
      toast.success(`${product.name} added to your cart.`);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className="compare-page">
      <div className="compare-header">
        <h1 className="compare-title">Compare Products</h1>
        <p className="compare-subtitle">Select products to compare</p>
      </div>

      <div className="compare-select-row">
        <label className="compare-select-label" htmlFor="compare-a">
          Compare:
        </label>
        <select
          id="compare-a"
          className="compare-select"
          value={productA.id}
          onChange={(e) => select("a", e.target.value)}
        >
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name.slice(0, 40)}
            </option>
          ))}
        </select>
        <span className="compare-vs-label">VS</span>
        <select
          id="compare-b"
          className="compare-select"
          value={productB.id}
          onChange={(e) => select("b", e.target.value)}
        >
          {products
            .filter((p) => p.id !== productA.id)
            .map((p) => (
              <option key={`b${p.id}`} value={p.id}>
                {p.name.slice(0, 40)}
              </option>
            ))}
        </select>
        <button
          type="button"
          className="admin-btn small"
          onClick={() => setParams({}, { replace: true })}
        >
          Clear selection
        </button>
      </div>

      <div className="compare-grid">
        {[productA, productB].map((p) => (
          <div className="compare-card" key={p.id}>
            <div className="compare-image-box">
              <img src={p.image} alt={p.name} className="compare-image" />
            </div>
            <h3 className="compare-product-name">{p.name}</h3>
            <span className="compare-price">{formatPrice(p.price)}</span>
            <button
              type="button"
              className="compare-cart-btn"
              onClick={() => add(p)}
              disabled={p.stock === 0}
            >
              <FiShoppingCart aria-hidden="true" /> ADD TO CART
            </button>
          </div>
        ))}
      </div>

      <div className="compare-table">
        <h3 className="compare-table-title">Specification Comparison</h3>
        <table className="compare-spec-table">
          <caption className="sr-only">
            Specification comparison between {productA.name} and {productB.name}
          </caption>
          <thead>
            <tr>
              <th scope="col">Specification</th>
              <th scope="col">{productA.name}</th>
              <th scope="col">{productB.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="spec-label">
                  {row.label}
                </th>
                <td>{row.a}</td>
                <td>{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Compare;

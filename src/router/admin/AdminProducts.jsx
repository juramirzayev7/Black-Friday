import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import {
  createProduct,
  deleteProduct,
  fetchAdminProducts,
  updateProduct,
} from "../../lib/admin";
import { fetchCategories } from "../../lib/products";
import { storageUrl } from "../../lib/supabase";
import { uploadProductImage } from "../../lib/uploads";
import "./Admin.css";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  old_price: "",
  category_slug: "",
  brand: "",
  sku: "",
  stock: "0",
  tags: "",
  image_path: "",
  is_featured: false,
  is_deal: false,
};

/** {"Color":["Silver","Gray"],"Storage":["256GB"]} -> the editable text form */
const toForm = (row) => ({
  name: row?.name ?? "",
  description: row?.description ?? "",
  price: row?.price ?? "",
  old_price: row?.old_price ?? "",
  category_slug: row?.category_slug ?? "",
  brand: row?.brand ?? "",
  sku: row?.sku ?? "",
  stock: row?.stock ?? 0,
  tags: (row?.tags ?? []).join(", "),
  image_path: row?.image_path ?? "",
  is_featured: Boolean(row?.is_featured),
  is_deal: Boolean(row?.is_deal),
});

export default function AdminProducts() {
  usePageTitle("Admin products");
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("q") ?? "");
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(
    params.get("edit") ? Number(params.get("edit")) : null,
  );
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const products = useAsync(
    () => fetchAdminProducts({ search: params.get("q") ?? "" }),
    [params.get("q")],
  );
  const categories = useAsync(fetchCategories, []);

  const set = (key) => (e) =>
    setForm((f) => ({
      ...f,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  // deep link from the dashboard's "low stock" list
  useEffect(() => {
    const id = params.get("edit");
    if (!id || !products.data) return;
    const row = products.data.find((p) => p.id === Number(id));
    if (row) {
      setForm(toForm(row));
      setEditingId(row.id);
    }
  }, [params, products.data]);

  const reset = () => {
    setForm(EMPTY);
    setEditingId(null);
    if (params.get("edit")) setParams({});
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingId) {
        await updateProduct(editingId, form);
        toast.success("Product updated.");
      } else {
        await createProduct(form);
        toast.success("Product created.");
      }
      reset();
      products.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (row) => {
    if (!window.confirm(`Delete "${row.name}"? This cannot be undone.`)) return;
    try {
      await deleteProduct(row.id);
      toast.success("Product deleted.");
      if (editingId === row.id) reset();
      products.reload();
    } catch (err) {
      toast.error(err);
    }
  };

  const quickStock = async (row, delta) => {
    try {
      await updateProduct(row.id, { ...toForm(row), stock: Number(row.stock) + delta });
      products.reload();
    } catch (err) {
      toast.error(err);
    }
  };

  const onImage = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadProductImage(file);
      setForm((f) => ({ ...f, image_path: path }));
      toast.success("Image uploaded.");
    } catch (err) {
      toast.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <form className="admin-panel" onSubmit={submit}>
        <h2>{editingId ? `Edit product #${editingId}` : "New product"}</h2>

        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor="p-name">Name</label>
            <input id="p-name" className="admin-input" value={form.name} onChange={set("name")} required />
          </div>
          <div className="admin-field">
            <label htmlFor="p-sku">SKU</label>
            <input id="p-sku" className="admin-input" value={form.sku} onChange={set("sku")} />
          </div>
          <div className="admin-field">
            <label htmlFor="p-cat">Category</label>
            <select id="p-cat" className="admin-select" value={form.category_slug} onChange={set("category_slug")}>
              <option value="">— none —</option>
              {(categories.data ?? []).map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="admin-field">
          <label htmlFor="p-desc">Description</label>
          <textarea id="p-desc" className="admin-textarea" value={form.description} onChange={set("description")} />
        </div>

        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor="p-price">Price (INR)</label>
            <input id="p-price" className="admin-input" type="number" min="0" step="0.01" value={form.price} onChange={set("price")} required />
          </div>
          <div className="admin-field">
            <label htmlFor="p-old">Old price (optional)</label>
            <input id="p-old" className="admin-input" type="number" min="0" step="0.01" value={form.old_price} onChange={set("old_price")} />
          </div>
          <div className="admin-field">
            <label htmlFor="p-stock">Stock</label>
            <input id="p-stock" className="admin-input" type="number" min="0" value={form.stock} onChange={set("stock")} required />
          </div>
          <div className="admin-field">
            <label htmlFor="p-brand">Brand</label>
            <input id="p-brand" className="admin-input" value={form.brand} onChange={set("brand")} />
          </div>
        </div>

        <div className="admin-field">
          <label htmlFor="p-tags">Tags (comma separated)</label>
          <input id="p-tags" className="admin-input" value={form.tags} onChange={set("tags")} />
        </div>

        <div className="admin-field">
          <label htmlFor="p-image">Product image</label>
          <input id="p-image" type="file" accept="image/*" onChange={onImage} disabled={uploading} />
          {form.image_path && (
            <p style={{ margin: "8px 0 0", display: "flex", alignItems: "center", gap: 10 }}>
              <img className="admin-thumb" src={storageUrl(form.image_path)} alt="" />
              <span style={{ fontSize: 12, color: "#7a809a", wordBreak: "break-all" }}>
                {form.image_path}
              </span>
            </p>
          )}
          {uploading && <p style={{ fontSize: 13 }}>Uploading…</p>}
        </div>

        <div className="admin-field" style={{ display: "flex", gap: 18 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
            <input type="checkbox" checked={form.is_featured} onChange={set("is_featured")} />
            Featured
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
            <input type="checkbox" checked={form.is_deal} onChange={set("is_deal")} />
            Deal
          </label>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" className="admin-btn primary" disabled={busy || uploading}>
            {busy ? "SAVING..." : editingId ? "SAVE CHANGES" : "CREATE PRODUCT"}
          </button>
          {editingId && (
            <button type="button" className="admin-btn" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <form
        className="admin-toolbar"
        onSubmit={(e) => {
          e.preventDefault();
          setParams(search.trim() ? { q: search.trim() } : {});
        }}
      >
        <label className="sr-only" htmlFor="prod-search">
          Search products
        </label>
        <input
          id="prod-search"
          className="admin-input"
          style={{ width: 260 }}
          placeholder="Name or SKU"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="admin-btn">
          Search
        </button>
      </form>

      <div className="admin-panel">
        {products.loading ? (
          <SkeletonRows count={6} />
        ) : products.error ? (
          <ErrorBox error={products.error} onRetry={products.reload} />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption>{products.data.length} product(s)</caption>
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Name</th>
                  <th scope="col">Category</th>
                  <th scope="col">Price</th>
                  <th scope="col">Stock</th>
                  <th scope="col">Flags</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.data.map((row) => (
                  <tr key={row.id}>
                    <td>
                      {row.image_path ? (
                        <img className="admin-thumb" src={storageUrl(row.image_path)} alt="" />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="wrap">{row.name}</td>
                    <td>{row.category_slug || "—"}</td>
                    <td>₹{row.price}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn small"
                        aria-label={`Decrease stock of ${row.name}`}
                        onClick={() => quickStock(row, -1)}
                      >
                        −
                      </button>{" "}
                      {row.stock}{" "}
                      <button
                        type="button"
                        className="admin-btn small"
                        aria-label={`Increase stock of ${row.name}`}
                        onClick={() => quickStock(row, 1)}
                      >
                        +
                      </button>
                    </td>
                    <td>
                      {row.is_featured ? "featured " : ""}
                      {row.is_deal ? "deal" : ""}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn small"
                        onClick={() => {
                          setForm(toForm(row));
                          setEditingId(row.id);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        Edit
                      </button>{" "}
                      <button type="button" className="admin-btn small danger" onClick={() => remove(row)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

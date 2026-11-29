import { useState } from "react";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { createCategory, deleteCategory, updateCategory } from "../../lib/admin";
import { fetchCategories } from "../../lib/products";
import { storageUrl } from "../../lib/supabase";
import "./Admin.css";

const EMPTY = { name: "", icon: "", image_path: "", position: 0 };

export default function AdminCategories() {
  usePageTitle("Admin categories");
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const categories = useAsync(fetchCategories, []);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingId) {
        await updateCategory(editingId, form);
        toast.success("Category updated.");
      } else {
        await createCategory(form);
        toast.success("Category created.");
      }
      setForm(EMPTY);
      setEditingId(null);
      categories.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (row) => {
    if (
      !window.confirm(
        `Delete "${row.name}"? Products in this category will lose their category.`,
      )
    )
      return;
    try {
      await deleteCategory(row.id);
      toast.success("Category deleted.");
      if (editingId === row.id) {
        setForm(EMPTY);
        setEditingId(null);
      }
      categories.reload();
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <>
      <form className="admin-panel" onSubmit={submit}>
        <h2>{editingId ? `Edit category #${editingId}` : "New category"}</h2>
        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor="c-name">Name</label>
            <input id="c-name" className="admin-input" value={form.name} onChange={set("name")} required />
          </div>
          <div className="admin-field">
            <label htmlFor="c-icon">Icon key</label>
            <input
              id="c-icon"
              className="admin-input"
              placeholder="e.g. mobile"
              value={form.icon}
              onChange={set("icon")}
            />
          </div>
          <div className="admin-field">
            <label htmlFor="c-pos">Position</label>
            <input
              id="c-pos"
              className="admin-input"
              type="number"
              value={form.position}
              onChange={set("position")}
            />
          </div>
          <div className="admin-field">
            <label htmlFor="c-image">Image path (Storage)</label>
            <input
              id="c-image"
              className="admin-input"
              placeholder="category-images/categories/x.svg"
              value={form.image_path}
              onChange={set("image_path")}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" className="admin-btn primary" disabled={busy}>
            {busy ? "SAVING..." : editingId ? "SAVE CHANGES" : "CREATE CATEGORY"}
          </button>
          {editingId && (
            <button
              type="button"
              className="admin-btn"
              onClick={() => {
                setForm(EMPTY);
                setEditingId(null);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="admin-panel">
        {categories.loading ? (
          <SkeletonRows count={5} />
        ) : categories.error ? (
          <ErrorBox error={categories.error} onRetry={categories.reload} />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption>{categories.data.length} category(ies)</caption>
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Name</th>
                  <th scope="col">Slug</th>
                  <th scope="col">Position</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.data.map((row) => (
                  <tr key={row.id}>
                    <td>
                      {row.image ? (
                        <img className="admin-thumb" src={row.image} alt="" />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="wrap">{row.name}</td>
                    <td>{row.slug}</td>
                    <td>{row.position}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn small"
                        onClick={() => {
                          setForm({
                            name: row.name,
                            icon: row.icon,
                            image_path: row.imagePath ?? "",
                            position: row.position,
                          });
                          setEditingId(row.id);
                        }}
                      >
                        Edit
                      </button>{" "}
                      <button
                        type="button"
                        className="admin-btn small danger"
                        onClick={() => remove(row)}
                      >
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

      <p style={{ fontSize: 13, color: "#7a809a" }}>
        Tip: paste a Storage path such as{" "}
        <code>{storageUrl("category-images/categories/example.svg").replace(/^https?:\/\/[^/]+/, "")}</code>{" "}
        — the leading part is added automatically by the app.
      </p>
    </>
  );
}

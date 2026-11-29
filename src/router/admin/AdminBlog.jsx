import { useState } from "react";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { createPost, deletePost, updatePost } from "../../lib/admin";
import { fetchBlogPosts } from "../../lib/blog";
import { storageUrl } from "../../lib/supabase";
import "./Admin.css";

const EMPTY = { title: "", excerpt: "", body: "", author: "", image_path: "" };

export default function AdminBlog() {
  usePageTitle("Admin blog");
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const posts = useAsync(() => fetchBlogPosts(), []);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingId) {
        await updatePost(editingId, form);
        toast.success("Post updated.");
      } else {
        await createPost(form);
        toast.success("Post published.");
      }
      setForm(EMPTY);
      setEditingId(null);
      posts.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (row) => {
    if (!window.confirm(`Delete "${row.title}"?`)) return;
    try {
      await deletePost(row.id);
      toast.success("Post deleted.");
      if (editingId === row.id) {
        setForm(EMPTY);
        setEditingId(null);
      }
      posts.reload();
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <>
      <form className="admin-panel" onSubmit={submit}>
        <h2>{editingId ? `Edit post #${editingId}` : "New post"}</h2>
        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor="b-title">Title</label>
            <input id="b-title" className="admin-input" value={form.title} onChange={set("title")} required />
          </div>
          <div className="admin-field">
            <label htmlFor="b-author">Author</label>
            <input id="b-author" className="admin-input" value={form.author} onChange={set("author")} />
          </div>
        </div>
        <div className="admin-field">
          <label htmlFor="b-excerpt">Excerpt</label>
          <input id="b-excerpt" className="admin-input" value={form.excerpt} onChange={set("excerpt")} />
        </div>
        <div className="admin-field">
          <label htmlFor="b-body">Body</label>
          <textarea id="b-body" className="admin-textarea" style={{ minHeight: 180 }} value={form.body} onChange={set("body")} required />
        </div>
        <div className="admin-field">
          <label htmlFor="b-image">Image path (Storage)</label>
          <input
            id="b-image"
            className="admin-input"
            placeholder="blog-images/posts/x.svg"
            value={form.image_path}
            onChange={set("image_path")}
          />
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" className="admin-btn primary" disabled={busy}>
            {busy ? "SAVING..." : editingId ? "SAVE CHANGES" : "PUBLISH"}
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
        {posts.loading ? (
          <SkeletonRows count={4} />
        ) : posts.error ? (
          <ErrorBox error={posts.error} onRetry={posts.reload} />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption>{posts.data.length} post(s)</caption>
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Title</th>
                  <th scope="col">Slug</th>
                  <th scope="col">Published</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.data.map((row) => (
                  <tr key={row.id}>
                    <td>{row.image ? <img className="admin-thumb" src={row.image} alt="" /> : "—"}</td>
                    <td className="wrap">{row.title}</td>
                    <td>{row.slug}</td>
                    <td>{new Date(row.publishedAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn small"
                        onClick={() => {
                          setForm({
                            title: row.title,
                            excerpt: row.excerpt,
                            body: row.body,
                            author: row.author,
                            image_path: "",
                          });
                          setEditingId(row.id);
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

      <p style={{ fontSize: 13, color: "#7a809a" }}>
        Image paths are relative to the public Storage root, for example{" "}
        <code>{storageUrl("blog-images/posts/example.svg").split("/storage/v1/object/public")[1]}</code>.
      </p>
    </>
  );
}

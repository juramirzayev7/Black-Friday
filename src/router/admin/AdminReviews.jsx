import { useState } from "react";

import { ErrorBox, SkeletonRows, Stars } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { deleteReview, fetchAllReviews } from "../../lib/admin";
import "./Admin.css";

export default function AdminReviews() {
  usePageTitle("Admin reviews");
  const toast = useToast();
  const [pending, setPending] = useState(null);
  const reviews = useAsync(fetchAllReviews, []);

  const remove = async (row) => {
    if (!window.confirm("Delete this review? The product rating will be recalculated.")) return;
    setPending(row.id);
    try {
      await deleteReview(row.id);
      toast.success("Review deleted.");
      reviews.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setPending(null);
    }
  };

  return (
    <div className="admin-panel">
      {reviews.loading ? (
        <SkeletonRows count={6} />
      ) : reviews.error ? (
        <ErrorBox error={reviews.error} onRetry={reviews.reload} />
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption>{reviews.data.length} review(s)</caption>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Author</th>
                <th scope="col">Rating</th>
                <th scope="col">Comment</th>
                <th scope="col">Date</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.data.map((row) => (
                <tr key={row.id}>
                  <td className="wrap">{row.products?.name ?? `#${row.product_id}`}</td>
                  <td>{row.user_name}</td>
                  <td>
                    <Stars value={row.rating} />
                  </td>
                  <td className="wrap">{row.comment}</td>
                  <td>{new Date(row.created_at).toLocaleDateString()}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-btn small danger"
                      disabled={pending === row.id}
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
  );
}

import { useState } from "react";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { deleteSubscriber, fetchSubscribers } from "../../lib/admin";
import "./Admin.css";

export default function AdminSubscribers() {
  usePageTitle("Admin newsletter");
  const toast = useToast();
  const [pending, setPending] = useState(null);
  const subscribers = useAsync(fetchSubscribers, []);

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(subscribers.data.map((s) => s.email).join("\n"));
      toast.success("Addresses copied to the clipboard.");
    } catch {
      toast.error("The browser blocked clipboard access.");
    }
  };

  const remove = async (row) => {
    if (!window.confirm(`Unsubscribe ${row.email}?`)) return;
    setPending(row.id);
    try {
      await deleteSubscriber(row.id);
      toast.success("Subscriber removed.");
      subscribers.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setPending(null);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-toolbar">
        <strong style={{ fontSize: 14 }}>{subscribers.data?.length ?? 0} subscriber(s)</strong>
        <button
          type="button"
          className="admin-btn small"
          onClick={copyAll}
          disabled={!subscribers.data?.length}
        >
          Copy all addresses
        </button>
      </div>

      {subscribers.loading ? (
        <SkeletonRows count={5} />
      ) : subscribers.error ? (
        <ErrorBox error={subscribers.error} onRetry={subscribers.reload} />
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption>Only admins can read this list — see the RLS policy in schema.sql</caption>
            <thead>
              <tr>
                <th scope="col">Email</th>
                <th scope="col">Subscribed</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.data.map((row) => (
                <tr key={row.id}>
                  <td>{row.email}</td>
                  <td>{new Date(row.created_at).toLocaleString()}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-btn small danger"
                      disabled={pending === row.id}
                      onClick={() => remove(row)}
                    >
                      Remove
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

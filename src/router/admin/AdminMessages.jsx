import { useState } from "react";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { deleteMessage, fetchMessages, setMessageHandled } from "../../lib/admin";
import "./Admin.css";

export default function AdminMessages() {
  usePageTitle("Admin messages");
  const toast = useToast();
  const [pending, setPending] = useState(null);
  const messages = useAsync(fetchMessages, []);

  const toggle = async (row) => {
    setPending(row.id);
    try {
      await setMessageHandled(row.id, !row.handled);
      messages.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setPending(null);
    }
  };

  const remove = async (row) => {
    if (!window.confirm(`Delete the message from ${row.email}?`)) return;
    setPending(row.id);
    try {
      await deleteMessage(row.id);
      toast.success("Message deleted.");
      messages.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setPending(null);
    }
  };

  return (
    <div className="admin-panel">
      {messages.loading ? (
        <SkeletonRows count={5} />
      ) : messages.error ? (
        <ErrorBox error={messages.error} onRetry={messages.reload} />
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption>
              {messages.data.length} message(s),{" "}
              {messages.data.filter((m) => !m.handled).length} still open
            </caption>
            <thead>
              <tr>
                <th scope="col">From</th>
                <th scope="col">Message</th>
                <th scope="col">Received</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.data.map((row) => (
                <tr key={row.id}>
                  <td className="wrap">
                    {row.name}
                    <div style={{ color: "#7a809a" }}>{row.email}</div>
                  </td>
                  <td className="wrap">{row.message}</td>
                  <td>{new Date(row.created_at).toLocaleString()}</td>
                  <td>{row.handled ? "handled" : "open"}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-btn small"
                      disabled={pending === row.id}
                      onClick={() => toggle(row)}
                    >
                      Mark {row.handled ? "open" : "handled"}
                    </button>{" "}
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

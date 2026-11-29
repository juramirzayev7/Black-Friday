import { useState } from "react";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAuth } from "../../context/auth-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { fetchUsers, setUserRole } from "../../lib/admin";
import "./Admin.css";

export default function AdminUsers() {
  usePageTitle("Admin users");
  const toast = useToast();
  const { user, isAdmin, reloadProfile } = useAuth();
  const [pending, setPending] = useState(null);
  const users = useAsync(fetchUsers, []);

  const changeRole = async (row, role) => {
    setPending(row.id);
    try {
      await setUserRole(row.id, role);
      toast.success(`${row.email} is now ${role}.`);
      // an admin demoting themselves would lock the panel on the next reload
      if (row.id === user?.id) await reloadProfile();
      users.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setPending(null);
    }
  };

  return (
    <div className="admin-panel">
      {users.loading ? (
        <SkeletonRows count={6} />
      ) : users.error ? (
        <ErrorBox error={users.error} onRetry={users.reload} />
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption>
              {users.data.length} account(s). The role column is the same one the
              RLS policies check through <code>public.is_admin()</code>.
            </caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Role</th>
                <th scope="col">Joined</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.data.map((row) => (
                <tr key={row.id}>
                  <td className="wrap">
                    {row.full_name || "—"}
                    {row.id === user?.id ? (
                      <div style={{ color: "#7a809a" }}>that is you</div>
                    ) : null}
                  </td>
                  <td>{row.email || "—"}</td>
                  <td>{row.phone || "—"}</td>
                  <td>{row.role}</td>
                  <td>{new Date(row.created_at).toLocaleDateString()}</td>
                  <td>
                    {row.role === "admin" ? (
                      <button
                        type="button"
                        className="admin-btn small danger"
                        disabled={pending === row.id || !isAdmin}
                        onClick={() => changeRole(row, "user")}
                      >
                        Make user
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="admin-btn small"
                        disabled={pending === row.id || !isAdmin}
                        onClick={() => changeRole(row, "admin")}
                      >
                        Make admin
                      </button>
                    )}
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

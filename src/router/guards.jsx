import { Navigate, useLocation } from "react-router-dom";

import { Loader } from "../components/common/ui";
import { useAuth } from "../context/auth-context";

function FullPageLoader() {
  return (
    <div className="state-box state-fullpage">
      <span className="state-spinner" />
      <p>Checking your session...</p>
    </div>
  );
}

/**
 * Client-side guard. It is UX only — the real enforcement lives in the RLS
 * policies and the SECURITY DEFINER RPCs, so a user who edits their way past
 * this still gets nothing from the database.
 */
export function RequireAuth({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullPageLoader />;
  if (!isAuthenticated)
    return <Navigate to="/account" replace state={{ from: location.pathname + location.search }} />;
  return children;
}

/**
 * Admin area. Signed out -> the dedicated admin sign-in page; signed in but not
 * an admin -> the account page with an explanation, never the panel itself.
 */
export function RequireAdmin({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullPageLoader />;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  if (!isAdmin)
    return <Navigate to="/account" replace state={{ denied: "admin", from: location.pathname }} />;
  return children;
}

export default RequireAuth;

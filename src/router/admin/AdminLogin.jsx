import { useState } from "react";
import { FiLock, FiMail } from "react-icons/fi";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/auth-context";
import { usePageTitle } from "../../hooks/usePageTitle";
import "./Admin.css";

/**
 * Separate sign-in for the panel. It uses the same Supabase auth as the
 * storefront — what makes it an *admin* login is the check below plus the RLS
 * policies: a normal account that signs in here simply gets bounced back out.
 */
export default function AdminLogin() {
  const { signIn, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  usePageTitle("Admin sign in");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  if (isAuthenticated && isAdmin) {
    return <Navigate to={location.state?.from ?? "/admin"} replace />;
  }

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await signIn({ email, password });
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message ?? "Could not sign in.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>Clicon admin</h1>
        <p className="admin-hint">
          Sign in with an account that has the <strong>admin</strong> role. The
          first account registered in a fresh project is created as an admin.
        </p>

        {error && (
          <p className="admin-status error" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={submit}>
          <div className="admin-field">
            <label htmlFor="admin-email">Email</label>
            <div style={{ position: "relative" }}>
              <FiMail
                aria-hidden="true"
                style={{ position: "absolute", left: 10, top: 12, color: "#8a90a6" }}
              />
              <input
                id="admin-email"
                className="admin-input"
                style={{ paddingLeft: 32 }}
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              className="admin-input"
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="admin-btn ghost small"
              onClick={() => setShowPass((s) => !s)}
            >
              {showPass ? "Hide password" : "Show password"}
            </button>
          </div>

          <button type="submit" className="admin-btn primary" disabled={busy} style={{ width: "100%" }}>
            {busy ? "SIGNING IN..." : "SIGN IN TO ADMIN"}
          </button>
        </form>

        <p style={{ marginTop: 18, fontSize: 13 }}>
          <Link to="/">← Back to the storefront</Link>
        </p>
      </div>
    </div>
  );
}

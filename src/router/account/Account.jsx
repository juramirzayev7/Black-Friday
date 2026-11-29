import { useEffect, useRef, useState } from "react";
import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiLogOut,
  FiMail,
  FiPackage,
  FiPhone,
  FiSettings,
  FiShield,
  FiUser,
} from "react-icons/fi";
import { FaFacebook, FaGithub, FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/auth-context";
import { useToast } from "../../context/toast-context";
import { usePageTitle } from "../../hooks/usePageTitle";
import { fetchAuthProviders, providerLabel } from "../../lib/authOptions";
import { storageUrl } from "../../lib/supabase";
import { uploadAvatar } from "../../lib/uploads";
import "./Account.css";

const PROVIDER_ICONS = { google: FaGoogle, facebook: FaFacebook, github: FaGithub };

function Account() {
  const {
    user,
    profile,
    role,
    isAdmin,
    displayName,
    signIn,
    signUp,
    signInWithProvider,
    signOut,
    sendPasswordReset,
    updatePassword,
    updateProfile,
    recovering,
    loading,
  } = useAuth();

  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  usePageTitle(user ? "My account" : "Sign in");

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { type, text }
  const [registered, setRegistered] = useState(false);
  const [providers, setProviders] = useState([]);
  const fileRef = useRef(null);

  // Google/Facebook are disabled in the Auth dashboard by default; showing a
  // button that can only fail is worse than not showing it
  useEffect(() => {
    fetchAuthProviders().then(setProviders);
  }, []);

  // sent from a guard, or from a failed admin-URL attempt
  useEffect(() => {
    if (location.state?.denied === "admin") {
      setMessage({
        type: "error",
        text: "That area is for administrators only. This account has the 'user' role.",
      });
    } else if (location.state?.from && !user) {
      setMessage({ type: "info", text: "Sign in to continue." });
    }
  }, [location.state, user]);

  useEffect(() => {
    if (!user) return;
    setName(profile?.full_name ?? user.user_metadata?.full_name ?? "");
    setPhone(profile?.phone ?? "");
  }, [user, profile?.full_name, profile?.phone]);

  const fail = (err) => setMessage({ type: "error", text: err.message });

  const afterAuth = (from) => {
    const next = from ?? location.state?.from;
    if (next) navigate(next, { replace: true });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      await signIn({ email, password });
      afterAuth();
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const { data } = await signUp({ name, email, password });
      // when email confirmation is enabled there is no session yet
      if (!data.session) {
        setMessage({
          type: "info",
          text: "Account created. Check your inbox to confirm your email, then sign in.",
        });
      }
      setRegistered(true);
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async () => {
    if (!email.trim()) {
      setMessage({ type: "error", text: "Enter your email first." });
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      await sendPasswordReset(email.trim());
      setMessage({
        type: "info",
        text: "Password reset link sent. Check your inbox — the link opens this page with a form to set a new password.",
      });
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleSocial = async (provider) => {
    setBusy(true);
    setMessage(null);
    try {
      await signInWithProvider(provider);
    } catch (err) {
      fail(err);
      setBusy(false);
    }
  };

  // ---------- password recovery ----------
  if (recovering && user) {
    const saveNewPassword = async (e) => {
      e.preventDefault();
      setBusy(true);
      setMessage(null);
      try {
        await updatePassword(newPassword);
        toast.success("Your password has been updated.");
        setNewPassword("");
      } catch (err) {
        fail(err);
      } finally {
        setBusy(false);
      }
    };

    return (
      <div className="account-page">
        <div className="account-card">
          <h2 className="account-title">Choose a new password</h2>
          <p className="account-subtitle">
            You followed a recovery link, so set a new password to finish.
          </p>
          <form className="account-form" onSubmit={saveNewPassword}>
            <div className="account-field">
              <label className="account-label" htmlFor="new-password">
                New password
              </label>
              <div className="account-input-wrap">
                <FiLock className="account-input-icon" aria-hidden="true" />
                <input
                  id="new-password"
                  type={showPass ? "text" : "password"}
                  className="account-input"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={6}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="account-password-toggle"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
                </button>
              </div>
            </div>
            {message && (
              <p className={`account-message ${message.type}`} role="alert">
                {message.text}
              </p>
            )}
            <button type="submit" className="account-submit-btn" disabled={busy}>
              {busy ? "SAVING..." : "SAVE NEW PASSWORD"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="account-page">
        <div className="account-card">
          <p className="account-subtitle" role="status">
            Checking your session...
          </p>
        </div>
      </div>
    );
  }

  // ---------- signed in ----------
  if (user) {
    const saveProfile = async (e) => {
      e.preventDefault();
      setBusy(true);
      setMessage(null);
      try {
        await updateProfile({ full_name: name, phone });
        toast.success("Profile updated.");
      } catch (err) {
        fail(err);
      } finally {
        setBusy(false);
      }
    };

    const pickAvatar = async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      setBusy(true);
      try {
        const path = await uploadAvatar(file, user.id);
        await updateProfile({ avatar_url: path });
        toast.success("Photo updated.");
      } catch (err) {
        fail(err);
      } finally {
        setBusy(false);
      }
    };

    return (
      <div className="account-page">
        <div className="account-box">
          <div className="account-avatar">
            {profile?.avatar_url ? (
              <img src={storageUrl(profile.avatar_url)} alt="" />
            ) : (
              <FiUser aria-hidden="true" />
            )}
            <label className="account-avatar-btn" htmlFor="avatar-input">
              {busy ? "…" : "Change"}
            </label>
            <input
              ref={fileRef}
              id="avatar-input"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={pickAvatar}
            />
          </div>

          <h1>Welcome back, {displayName}</h1>
          <p>You are signed in to your Clicon account.</p>

          <p className={`account-role account-role-${role}`}>
            <FiShield aria-hidden="true" /> Role: {role}
            {isAdmin ? " — you can open the admin panel." : ""}
          </p>

          <div className="account-meta">
            <span>
              <FiMail aria-hidden="true" /> {user.email}
            </span>
          </div>

          {message && (
            <p className={`account-message ${message.type}`} role="alert">
              {message.text}
            </p>
          )}

          <form className="account-form" onSubmit={saveProfile}>
            <div className="account-field">
              <label className="account-label" htmlFor="profile-name">
                Full name
              </label>
              <div className="account-input-wrap">
                <FiUser className="account-input-icon" aria-hidden="true" />
                <input
                  id="profile-name"
                  type="text"
                  className="account-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="account-field">
              <label className="account-label" htmlFor="profile-phone">
                Phone
              </label>
              <div className="account-input-wrap">
                <FiPhone className="account-input-icon" aria-hidden="true" />
                <input
                  id="profile-phone"
                  type="tel"
                  className="account-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="account-submit-btn" disabled={busy}>
              {busy ? "SAVING..." : "SAVE PROFILE"}
            </button>
          </form>

          <div className="account-actions">
            <Link to="/shop" className="account-btn-link primary">
              CONTINUE SHOPPING
            </Link>
            <Link to="/orders" className="account-btn-link">
              <FiPackage aria-hidden="true" /> MY ORDERS
            </Link>
            {isAdmin && (
              <a
                href="/admin"
                target="_blank"
                rel="noreferrer"
                className="account-btn-link"
              >
                <FiSettings aria-hidden="true" /> ADMIN PANEL (new tab)
              </a>
            )}
            <button
              type="button"
              className="account-btn-link danger"
              onClick={() => signOut()}
            >
              <FiLogOut aria-hidden="true" /> SIGN OUT
            </button>
            <Link to="/" className="account-btn-link">
              GO TO HOME
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---------- registered, waiting for email confirmation ----------
  if (registered) {
    return (
      <div className="account-page">
        <div className="account-box">
          <div className="account-success-icon green">
            <FiUser aria-hidden="true" />
          </div>
          <h1>Account Created!</h1>
          <p>
            Thank you {name}! Your account has been created successfully.
          </p>
          <div className="account-actions">
            <button
              type="button"
              className="account-btn-link primary"
              onClick={() => {
                setRegistered(false);
                setMode("login");
              }}
            >
              GO TO SIGN IN
            </button>
            <Link to="/shop" className="account-btn-link">
              START SHOPPING
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---------- signed out ----------
  return (
    <div className="account-page">
      <div className="account-card">
        <div className="account-tabs" role="tablist" aria-label="Account">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={`account-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => {
              setMode("login");
              setMessage(null);
            }}
          >
            SIGN IN
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            className={`account-tab ${mode === "register" ? "active" : ""}`}
            onClick={() => {
              setMode("register");
              setMessage(null);
            }}
          >
            REGISTER
          </button>
        </div>

        <h2 className="account-title">
          {mode === "login" ? "Sign In" : "Create Account"}
        </h2>
        <p className="account-subtitle">
          {mode === "login"
            ? "Enter your details to access your account"
            : "Fill in the form to create your account"}
        </p>

        {message && (
          <p className={`account-message ${message.type}`} role="alert">
            {message.text}
          </p>
        )}

        <form
          className="account-form"
          onSubmit={mode === "login" ? handleLogin : handleRegister}
        >
          {mode === "register" && (
            <div className="account-field">
              <label className="account-label" htmlFor="reg-name">
                Full Name
              </label>
              <div className="account-input-wrap">
                <FiUser className="account-input-icon" aria-hidden="true" />
                <input
                  id="reg-name"
                  type="text"
                  placeholder="John Doe"
                  className="account-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            </div>
          )}

          <div className="account-field">
            <label className="account-label" htmlFor="acc-email">
              Email Address
            </label>
            <div className="account-input-wrap">
              <FiMail className="account-input-icon" aria-hidden="true" />
              <input
                id="acc-email"
                type="email"
                placeholder="name@example.com"
                className="account-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="account-field">
            <label className="account-label" htmlFor="acc-password">
              Password
            </label>
            <div className="account-input-wrap">
              <FiLock className="account-input-icon" aria-hidden="true" />
              <input
                id="acc-password"
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                className="account-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                required
              />
              <button
                type="button"
                className="account-password-toggle"
                onClick={() => setShowPass((s) => !s)}
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
              </button>
            </div>
          </div>

          {mode === "login" && (
            <div className="account-remember-row">
              <button
                type="button"
                className="account-forgot"
                onClick={handleReset}
                disabled={busy}
              >
                Forgot password?
              </button>
            </div>
          )}

          <button type="submit" className="account-submit-btn" disabled={busy}>
            {busy ? "PLEASE WAIT" : mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
          </button>
        </form>

        {providers.length > 0 && (
          <>
            <div className="account-divider">
              <span>or continue with</span>
            </div>
            <div className="account-social-row">
              {providers.map((provider) => {
                const Icon = PROVIDER_ICONS[provider] ?? FiUser;
                return (
                  <button
                    key={provider}
                    type="button"
                    className="account-social-btn"
                    onClick={() => handleSocial(provider)}
                    disabled={busy}
                  >
                    <Icon aria-hidden="true" /> {providerLabel(provider)}
                  </button>
                );
              })}
            </div>
          </>
        )}

        <p className="account-admin-link">
          <Link to="/admin/login">Administrator sign in →</Link>
        </p>
      </div>
    </div>
  );
}

export default Account;

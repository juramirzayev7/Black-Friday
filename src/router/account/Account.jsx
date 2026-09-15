import { useState } from "react";
import { FiLock, FiMail, FiUser, FiEye, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import "./Account.css";

function Account() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) setLoggedIn(true);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (email && password && name) setRegistered(true);
  };

  if (loggedIn) {
    return (
      <div className="account-page">
        <div className="account-box">
          <div className="account-success-icon">
            <FiUser />
          </div>
          <h1>Welcome back, {email.split("@")[0]}</h1>
          <p>You have successfully signed in to your account.</p>
          <div className="account-actions">
            <Link to="/shop" className="account-btn-link primary">
              CONTINUE SHOPPING
            </Link>
            <Link to="/" className="account-btn-link">
              GO TO HOME
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (registered) {
    return (
      <div className="account-page">
        <div className="account-box">
          <div className="account-success-icon green">
            <FiUser />
          </div>
          <h1>Account Created!</h1>
          <p>
            Thank you {name}! Your account has been created successfully.
          </p>
          <div className="account-actions">
            <Link to="/shop" className="account-btn-link primary">
              START SHOPPING
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="account-page">
      <div className="account-card">
        <div className="account-tabs">
          <button
            className={`account-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => setMode("login")}
          >
            SIGN IN
          </button>
          <button
            className={`account-tab ${mode === "register" ? "active" : ""}`}
            onClick={() => setMode("register")}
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

        <form
          className="account-form"
          onSubmit={mode === "login" ? handleLogin : handleRegister}
        >
          {mode === "register" && (
            <div className="account-field">
              <label className="account-label">Full Name</label>
              <div className="account-input-wrap">
                <FiUser className="account-input-icon" />
                <input
                  type="text"
                  placeholder="John Doe"
                  className="account-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="account-field">
            <label className="account-label">Email Address</label>
            <div className="account-input-wrap">
              <FiMail className="account-input-icon" />
              <input
                type="email"
                placeholder="name@example.com"
                className="account-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="account-field">
            <label className="account-label">Password</label>
            <div className="account-input-wrap">
              <FiLock className="account-input-icon" />
              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                className="account-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="account-password-toggle"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>
          </div>

          {mode === "login" && (
            <div className="account-remember-row">
              <label className="account-remember">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="account-forgot" onClick={() => setMode("register")}>
                Forgot password?
              </a>
            </div>
          )}

          <button type="submit" className="account-submit-btn">
            {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
          </button>
        </form>

        <div className="account-divider">
          <span>or continue with</span>
        </div>

        <div className="account-social-row">
          <button className="account-social-btn">
            <FaGoogle /> Google
          </button>
          <button className="account-social-btn">
            <FaFacebook /> Facebook
          </button>
        </div>
      </div>
    </div>
  );
}

export default Account;
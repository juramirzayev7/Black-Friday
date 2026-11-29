import {
  FiGrid,
  FiPackage,
  FiTag,
  FiEdit3,
  FiStar,
  FiInbox,
  FiMail,
  FiUsers,
  FiShoppingCart,
  FiExternalLink,
  FiLogOut,
} from "react-icons/fi";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/auth-context";
import { usePageTitle } from "../../hooks/usePageTitle";
import "./Admin.css";

const LINKS = [
  { to: "/admin", label: "Dashboard", Icon: FiGrid, end: true },
  { to: "/admin/orders", label: "Orders", Icon: FiShoppingCart },
  { to: "/admin/products", label: "Products", Icon: FiPackage },
  { to: "/admin/categories", label: "Categories", Icon: FiTag },
  { to: "/admin/blog", label: "Blog", Icon: FiEdit3 },
  { to: "/admin/reviews", label: "Reviews", Icon: FiStar },
  { to: "/admin/messages", label: "Messages", Icon: FiInbox },
  { to: "/admin/subscribers", label: "Newsletter", Icon: FiMail },
  { to: "/admin/users", label: "Users", Icon: FiUsers },
];

export default function AdminLayout() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  usePageTitle("Admin");

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>Clicon</span>
          <small>Admin panel</small>
        </div>

        <nav aria-label="Admin sections">
          {LINKS.map(({ to, label, Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `admin-nav-link${isActive ? " active" : ""}`}
            >
              <Icon aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-foot">
          <Link to="/" target="_blank" rel="noreferrer">
            <FiExternalLink aria-hidden="true" /> Open storefront
          </Link>
          <button type="button" onClick={handleSignOut}>
            <FiLogOut aria-hidden="true" /> Sign out
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <h1>Clicon administration</h1>
          <div className="admin-topbar-actions">
            <span>
              {profile?.full_name || profile?.email} · admin
            </span>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

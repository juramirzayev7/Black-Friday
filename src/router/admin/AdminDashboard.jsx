import { Link } from "react-router-dom";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { fetchAllOrders, fetchDashboardStats } from "../../lib/admin";
import { formatPrice } from "../../lib/supabase";
import "./Admin.css";

const STAT_CARDS = [
  { key: "orders", label: "Orders" },
  { key: "pending", label: "Awaiting fulfilment" },
  { key: "products", label: "Products" },
  { key: "categories", label: "Categories" },
  { key: "customers", label: "Customers" },
  { key: "reviews", label: "Reviews" },
  { key: "openMessages", label: "Open messages" },
  { key: "subscribers", label: "Subscribers" },
];

export default function AdminDashboard() {
  usePageTitle("Admin dashboard");
  const stats = useAsync(fetchDashboardStats, []);
  const orders = useAsync(() => fetchAllOrders(), []);

  if (stats.loading) return <SkeletonRows count={6} />;
  if (stats.error) return <ErrorBox error={stats.error} onRetry={stats.reload} />;

  return (
    <>
      <div className="admin-stats">
        <div className="admin-stat">
          <span>Revenue (excl. cancelled)</span>
          <strong>{formatPrice(stats.data.revenue)}</strong>
        </div>
        {STAT_CARDS.map(({ key, label }) => (
          <div className="admin-stat" key={key}>
            <span>{label}</span>
            <strong>{stats.data[key]}</strong>
          </div>
        ))}
      </div>

      {stats.data.lowStock.length > 0 && (
        <div className="admin-panel">
          <h2>Low or no stock</h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption>Products with 5 or fewer units left</caption>
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">In stock</th>
                </tr>
              </thead>
              <tbody>
                {stats.data.lowStock.map((p) => (
                  <tr key={p.id}>
                    <td className="wrap">
                      <Link to={`/admin/products?edit=${p.id}`}>{p.name}</Link>
                    </td>
                    <td>{p.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="admin-panel">
        <h2>Latest orders</h2>
        {orders.loading ? (
          <SkeletonRows count={4} />
        ) : orders.error ? (
          <ErrorBox error={orders.error} onRetry={orders.reload} />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption>
                <Link to="/admin/orders">See all orders</Link>
              </caption>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Status</th>
                  <th scope="col">Total</th>
                  <th scope="col">Placed</th>
                </tr>
              </thead>
              <tbody>
                {(orders.data ?? []).slice(0, 8).map((o) => (
                  <tr key={o.id}>
                    <td>
                      <Link to={`/admin/orders?q=${o.id}`}>#{o.id}</Link>
                    </td>
                    <td className="wrap">{o.full_name || o.email}</td>
                    <td>{o.status}</td>
                    <td>{formatPrice(o.total)}</td>
                    <td>{new Date(o.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

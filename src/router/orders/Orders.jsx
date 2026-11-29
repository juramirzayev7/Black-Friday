import { useState } from "react";
import { Link } from "react-router-dom";

import { EmptyBox, ErrorBox, Loader } from "../../components/common/ui";
import { useAuth } from "../../context/auth-context";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { cancelOrder, fetchOrderItems, fetchOrders } from "../../lib/orders";
import { formatPrice } from "../../lib/supabase";
import "./Orders.css";

const FLOW = ["pending", "paid", "shipped", "delivered"];

function Orders() {
  const { isAuthenticated, user, loading: authLoading } = useAuth();
  const toast = useToast();
  const [openId, setOpenId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  usePageTitle("My orders");

  // fetchOrders needs the user id: RLS already scopes the rows, but an explicit
  // filter keeps the query honest and lets us skip it for guests
  const { data, loading, error, reload } = useAsync(
    () => (user ? fetchOrders(user.id) : Promise.resolve([])),
    [user?.id],
    { enabled: !authLoading },
  );

  const items = useAsync(
    () => (openId ? fetchOrderItems(openId) : Promise.resolve([])),
    [openId],
    { enabled: Boolean(openId) },
  );

  if (authLoading || loading) return <Loader label="Loading your orders..." />;

  if (!isAuthenticated) {
    return (
      <div className="orders-page">
        <EmptyBox title="Sign in to see your orders.">
          <Link to="/account" className="shop-link">
            Go to Sign In
          </Link>
        </EmptyBox>
      </div>
    );
  }

  const orders = data ?? [];

  const cancel = async (order) => {
    if (!window.confirm(`Cancel order #${order.id}? The items go back into stock.`))
      return;
    setBusyId(order.id);
    try {
      await cancelOrder(order.id);
      toast.success(`Order #${order.id} cancelled.`);
      reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1 className="orders-title">My Orders</h1>
        <p className="orders-subtitle">Track everything you have bought</p>
      </div>

      {error && <ErrorBox error={error} onRetry={reload} />}

      {orders.length === 0 && !error && (
        <EmptyBox title="You have not placed any orders yet.">
          <Link to="/shop" className="shop-link">
            Start shopping
          </Link>
        </EmptyBox>
      )}

      <div className="orders-list">
        {orders.map((order) => {
          const cancelled = order.status === "cancelled";
          const reached = FLOW.indexOf(order.status);

          return (
            <div className="order-card" key={order.id}>
              <div className="order-card-head">
                <div>
                  <h2>Order #{order.id}</h2>
                  <p className="order-date">
                    {new Date(order.created_at).toLocaleString("en-GB")}
                  </p>
                  {order.tracking_number && (
                    <p className="order-date">
                      Tracking: <strong>{order.tracking_number}</strong>
                    </p>
                  )}
                </div>
                <span className={`order-status status-${order.status}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-card-rows">
                <div>
                  <span>Subtotal</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </div>
                <div>
                  <span>Shipping</span>
                  <span>
                    {Number(order.shipping) === 0
                      ? "Free"
                      : formatPrice(order.shipping)}
                  </span>
                </div>
                <div className="order-total">
                  <span>Total</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>

              {!cancelled && (
                <div className="order-status-progress">
                  {FLOW.map((s, i) => (
                    <span key={s} className={`step${i <= reached ? " done" : ""}`}>
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="order-items-toggle"
                  aria-expanded={openId === order.id}
                  onClick={() => setOpenId(openId === order.id ? null : order.id)}
                >
                  {openId === order.id ? "Hide items" : "View items"}
                </button>

                {order.status === "pending" && (
                  <button
                    type="button"
                    className="order-items-toggle"
                    disabled={busyId === order.id}
                    onClick={() => cancel(order)}
                  >
                    {busyId === order.id ? "Cancelling..." : "Cancel order"}
                  </button>
                )}
              </div>

              {openId === order.id && (
                <div className="order-items">
                  {items.loading && <Loader label="Loading items..." />}
                  {items.error && <ErrorBox error={items.error} onRetry={items.reload} />}
                  {(items.data ?? []).map((line) => (
                    <div className="order-line" key={line.id}>
                      {line.product_id ? (
                        <Link to={`/product/${line.product_id}`}>{line.product_name}</Link>
                      ) : (
                        <span>{line.product_name}</span>
                      )}
                      {line.variant && (
                        <span className="order-line-variant">{line.variant}</span>
                      )}
                      <span>
                        {line.quantity} x {formatPrice(line.unit_price)}
                      </span>
                      <span>{formatPrice(line.unit_price * line.quantity)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Orders;

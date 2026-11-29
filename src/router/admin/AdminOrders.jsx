import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { ErrorBox, SkeletonRows } from "../../components/common/ui";
import { useToast } from "../../context/toast-context";
import { useAsync } from "../../hooks/useAsync";
import { usePageTitle } from "../../hooks/usePageTitle";
import { fetchAllOrders, setOrderStatus } from "../../lib/admin";
import { fetchOrderItems } from "../../lib/orders";
import { formatPrice } from "../../lib/supabase";
import "./Admin.css";

const STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  usePageTitle("Admin orders");
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState(params.get("q") ?? "");
  const [openId, setOpenId] = useState(null);
  const [tracking, setTracking] = useState({});
  const [busyId, setBusyId] = useState(null);

  const orders = useAsync(
    () => fetchAllOrders({ status, search: params.get("q") ?? "" }),
    [status, params.get("q")],
  );
  const items = useAsync(
    () => (openId ? fetchOrderItems(openId) : Promise.resolve([])),
    [openId],
    { enabled: Boolean(openId) },
  );

  const apply = async (order, nextStatus) => {
    setBusyId(order.id);
    try {
      await setOrderStatus(order.id, nextStatus, tracking[order.id]);
      toast.success(`Order #${order.id} is now ${nextStatus}.`);
      orders.reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <form
        className="admin-toolbar"
        onSubmit={(e) => {
          e.preventDefault();
          setParams(search.trim() ? { q: search.trim() } : {});
        }}
      >
        <label className="sr-only" htmlFor="orders-status">
          Status
        </label>
        <select
          id="orders-status"
          className="admin-select"
          style={{ width: 160 }}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="orders-search">
          Search orders
        </label>
        <input
          id="orders-search"
          className="admin-input"
          style={{ width: 240 }}
          placeholder="Email, name or order number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="admin-btn">
          Search
        </button>
        {search && (
          <button
            type="button"
            className="admin-btn ghost"
            onClick={() => {
              setSearch("");
              setParams({});
            }}
          >
            Clear
          </button>
        )}
      </form>

      <div className="admin-panel">
        {orders.loading ? (
          <SkeletonRows count={6} />
        ) : orders.error ? (
          <ErrorBox error={orders.error} onRetry={orders.reload} />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption>{orders.data.length} order(s)</caption>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Total</th>
                  <th scope="col">Status</th>
                  <th scope="col">Tracking</th>
                  <th scope="col">Placed</th>
                  <th scope="col">Items</th>
                </tr>
              </thead>
              <tbody>
                {orders.data.map((o) => (
                  <tr key={o.id}>
                    <td>#{o.id}</td>
                    <td className="wrap">
                      {o.full_name || "—"}
                      {o.city ? <div style={{ color: "#7a809a" }}>{o.city}</div> : null}
                    </td>
                    <td className="wrap">
                      {o.email}
                      {o.phone ? <div style={{ color: "#7a809a" }}>{o.phone}</div> : null}
                    </td>
                    <td>{formatPrice(o.total)}</td>
                    <td>
                      <label className="sr-only" htmlFor={`status-${o.id}`}>
                        Status for order {o.id}
                      </label>
                      <select
                        id={`status-${o.id}`}
                        className="admin-select"
                        value={o.status}
                        disabled={busyId === o.id}
                        onChange={(e) => apply(o, e.target.value)}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <label className="sr-only" htmlFor={`tracking-${o.id}`}>
                        Tracking number for order {o.id}
                      </label>
                      <input
                        id={`tracking-${o.id}`}
                        className="admin-input"
                        style={{ width: 150 }}
                        placeholder="optional"
                        value={tracking[o.id] ?? o.tracking_number ?? ""}
                        onChange={(e) =>
                          setTracking((t) => ({ ...t, [o.id]: e.target.value }))
                        }
                        onBlur={(e) => {
                          const next = e.target.value.trim();
                          if (next && next !== (o.tracking_number ?? "")) apply(o, o.status);
                        }}
                      />
                    </td>
                    <td>{new Date(o.created_at).toLocaleString()}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn small"
                        onClick={() => setOpenId(openId === o.id ? null : o.id)}
                        aria-expanded={openId === o.id}
                      >
                        {openId === o.id ? "Hide" : "Show"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {openId && (
          <div className="admin-panel" style={{ marginTop: 16, background: "#fafbff" }}>
            <h2>Items in order #{openId}</h2>
            {items.loading ? (
              <SkeletonRows count={2} />
            ) : items.error ? (
              <ErrorBox error={items.error} onRetry={items.reload} />
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <caption>
                    {items.data.length} line(s)
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Product</th>
                      <th scope="col">Variant</th>
                      <th scope="col">Unit price</th>
                      <th scope="col">Qty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.data.map((line) => (
                      <tr key={line.id}>
                        <td className="wrap">{line.product_name}</td>
                        <td>{line.variant || "—"}</td>
                        <td>{formatPrice(line.unit_price)}</td>
                        <td>{line.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

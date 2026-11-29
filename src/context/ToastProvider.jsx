import { useCallback, useMemo, useRef, useState } from "react";
import { FiAlertCircle, FiCheckCircle, FiInfo, FiX } from "react-icons/fi";

import { ToastContext } from "./toast-context";

const ICONS = {
  error: FiAlertCircle,
  success: FiCheckCircle,
  info: FiInfo,
};

const DEFAULT_TTL = 5000;

/**
 * Global feedback channel. The cart/wishlist providers used to swallow every
 * server error with `.catch(() => {})`, which left the screen showing something
 * different from the database with no explanation — they report here instead.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const push = useCallback(
    (type, text, ttl = DEFAULT_TTL) => {
      if (!text) return;
      const id = nextId.current++;
      setToasts((list) => [...list.slice(-3), { id, type, text }]);
      if (ttl > 0) {
        timers.current.set(
          id,
          setTimeout(() => dismiss(id), ttl),
        );
      }
    },
    [dismiss],
  );

  const value = useMemo(
    () => ({
      notify: (text, ttl) => push("info", text, ttl),
      success: (text, ttl) => push("success", text, ttl),
      error: (err, ttl) =>
        push("error", err?.message ?? (typeof err === "string" ? err : "Unknown error"), ttl),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* assertive so a failed write is announced, not just shown */}
      <div className="toast-stack" role="alert" aria-live="assertive">
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] ?? FiInfo;
          return (
            <div key={toast.id} className={`toast toast-${toast.type}`}>
              <Icon className="toast-icon" aria-hidden="true" />
              <p className="toast-text">{toast.text}</p>
              <button
                type="button"
                className="toast-close"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

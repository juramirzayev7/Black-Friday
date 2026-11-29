import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FiAlertCircle, FiInbox } from "react-icons/fi";

export function Loader({ label = "Loading...", className = "" }) {
  return (
    <div className={`state-box ${className}`} role="status" aria-live="polite">
      <span className="state-spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  if (!error) return null;
  return (
    <div className="state-box state-error" role="alert">
      <FiAlertCircle className="state-icon" aria-hidden="true" />
      <p>{error.message ?? String(error)}</p>
      {onRetry && (
        <button type="button" className="state-retry" onClick={() => onRetry()}>
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyBox({ title = "Nothing here yet", children }) {
  return (
    <div className="state-box state-empty">
      <FiInbox className="state-icon" aria-hidden="true" />
      <p>{title}</p>
      {children}
    </div>
  );
}

/** Card-shaped placeholder so a slow query does not collapse the layout. */
export function Skeleton({ count = 4, height = 220, className = "" }) {
  return (
    <div className={`skeleton-grid ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skeleton-card" style={{ height }} />
      ))}
    </div>
  );
}

export function SkeletonRows({ count = 5 }) {
  return (
    <div className="skeleton-rows" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skeleton-row" />
      ))}
    </div>
  );
}

export function Stars({ value = 0, className = "" }) {
  // a bad value used to crash the page via "★".repeat(n)
  const rounded = Math.min(5, Math.max(0, Math.round(Number(value) || 0)));
  return (
    <div
      className={`stars ${className}`}
      role="img"
      aria-label={`${rounded} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) =>
        i < rounded ? (
          <AiFillStar key={i} aria-hidden="true" />
        ) : (
          <AiOutlineStar key={i} aria-hidden="true" />
        ),
      )}
    </div>
  );
}

export function Badge({ tone = "neutral", children }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

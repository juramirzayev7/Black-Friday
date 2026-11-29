import { Component } from "react";

/**
 * Catches render-time errors so one broken page cannot white-screen the whole
 * app. Without this a bad rating value or a null image used to blank the root.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("[ErrorBoundary]", error, info?.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    if (this.props.fallback) return this.props.fallback(error, this.reset);

    return (
      <div className="state-box state-error" role="alert">
        <p className="state-title">Something went wrong on this page.</p>
        <p>{error.message ?? String(error)}</p>
        <div className="state-actions">
          <button type="button" className="state-retry" onClick={this.reset}>
            Try again
          </button>
          <button
            type="button"
            className="state-retry"
            onClick={() => window.location.assign("/")}
          >
            Go to the home page
          </button>
        </div>
      </div>
    );
  }

  reset = () => this.setState({ error: null });
}

export default ErrorBoundary;

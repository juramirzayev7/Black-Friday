import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Runs an async loader whenever `deps` change and tracks
 * { data, loading, error, reload }.
 *
 * State is reset during render (React's documented "adjust state when an input
 * changes" pattern) and the fetch itself only calls setState after it has
 * resolved, so there is no synchronous setState inside an effect.
 *
 *   const { data, loading, error, reload } = useAsync(
 *     () => fetchProducts({ category }),
 *     [category],
 *   );
 */
export function useAsync(loader, deps = [], options = {}) {
  const { initialData = null, enabled = true } = options;

  // deps must be JSON-serialisable; the key is what the effect watches.
  // Functions inside deps stringify to null, so an inline arrow changing
  // identity on every render does not trigger a refetch.
  const key = JSON.stringify(deps);
  // `enabled` is part of the state key: flipping it on must restart the fetch
  // and put us back into the loading state
  const stateKey = `${enabled ? "1" : "0"}|${key}`;

  const [token, setToken] = useState(0);
  const [state, setState] = useState({
    key: stateKey,
    data: initialData,
    error: null,
    pending: enabled,
  });

  // reset while rendering, before the effect below ever runs
  if (state.key !== stateKey) {
    setState({ key: stateKey, data: initialData, error: null, pending: enabled });
  }

  const loaderRef = useRef(loader);
  useEffect(() => {
    loaderRef.current = loader;
  });

  useEffect(() => {
    if (!enabled) return undefined;

    let cancelled = false;
    const commit = (next) => {
      if (!cancelled) setState((s) => (s.key === stateKey ? next : s));
    };

    Promise.resolve()
      .then(() => loaderRef.current())
      .then((data) =>
        commit({ key: stateKey, data, error: null, pending: false }),
      )
      .catch((error) =>
        commit({ key: stateKey, data: initialData, error, pending: false }),
      );

    return () => {
      cancelled = true;
    };
    // `initialData` is only read as a fallback value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, stateKey, token]);

  const reload = useCallback(() => setToken((t) => t + 1), []);
  const setData = useCallback(
    (updater) =>
      setState((s) => ({
        ...s,
        data: typeof updater === "function" ? updater(s.data) : updater,
      })),
    [],
  );

  return {
    data: state.data,
    loading: enabled && state.pending,
    error: state.error,
    reload,
    setData,
  };
}

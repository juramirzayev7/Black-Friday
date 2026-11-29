import { useEffect } from "react";

const SUFFIX = "Clicon";

/** Per-route document.title — the app is client-rendered, so this is the only title a crawler sees. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SUFFIX}` : SUFFIX;
  }, [title]);
}

export default usePageTitle;
